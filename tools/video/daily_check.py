"""매일 업로드 점검(팀장님 2026-11-15 「매일 유튜브와 인스타에 1개 이상, 꾸준히 올리는 게 중요해」).

사용: python3 tools/video/daily_check.py [--days 14] [--report-only]
기본 실행은 비공개 작업 저장소에 공유된 서버 게시 영수증으로 판정합니다.
14일 유튜브 예정표와 7일간의 공개·고정용 댓글·인스타 게시·첫 댓글을 출력합니다.
오류대장과 우체통 전달도 점검합니다. 서버에서 --report-only를 붙이면 검사 결과만 읽고 공유·알림 기록을 생략합니다.
마지막 줄은 점검 결과 JSON입니다.
확인된 당일 승인 인스타 미게시로 직접 게시가 필요하면 종료 코드 1을 반환합니다.
"""
import sys, os, json, datetime
from pathlib import Path
os.environ.setdefault('EZ_HOME',str(Path(__file__).resolve().parents[3]))
sys.path.insert(0, os.path.dirname(__file__))
import youtube_upload as yt
from comment_retry import enqueue
import importlib.util

KST = datetime.timezone(datetime.timedelta(hours=9))


def course_labels():
    """옛 이름/코드 이름 업로드표를 읽어 표시만 연결합니다. 일정은 바꾸지 않습니다."""
    try:
        spec=importlib.util.spec_from_file_location('daily_course_codes',Path(__file__).parents[1]/'강좌코드.py')
        module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)
        work=module.work_dir();labels={}
        for path in (work/'업로드').glob('*.json') if work else []:
            code=module.code_of(path.stem)
            if not code:continue
            data=json.loads(path.read_text(encoding='utf-8'))
            for row in data.get('결과',{}).values():
                if isinstance(row,dict) and row.get('id'):labels[row['id']]=code
        return labels
    except (OSError,ValueError,ImportError,TypeError,AttributeError):return {}


def kst_day(iso):
    return datetime.datetime.fromisoformat(iso.replace("Z", "+00:00")).astimezone(KST).date()


def youtube_days(start, days, navigation_items=None):
    labels=course_labels()
    ch = yt.api("GET", "channels?part=contentDetails&mine=true")["items"][0]
    uploads = ch["contentDetails"]["relatedPlaylists"]["uploads"]
    ids, token = [], ""
    for _ in range(4):                                   # 최근 올린 영상 200개까지
        r = yt.api("GET", f"playlistItems?part=contentDetails&playlistId={uploads}&maxResults=50" + (f"&pageToken={token}" if token else ""))
        ids += [i["contentDetails"]["videoId"] for i in r.get("items", [])]
        token = r.get("nextPageToken")
        if not token:
            break
    per = {start + datetime.timedelta(d): [] for d in range(days)}
    recent = []                                           # 최근 7일 공개 영상(댓글 점검용)
    now = datetime.datetime.now(datetime.timezone.utc)
    for k in range(0, len(ids), 50):
        r = yt.api("GET", "videos?part=status,snippet&id=" + ",".join(ids[k:k + 50]))
        for v in r.get("items", []):
            code=labels.get(v['id'],'')
            title=(code+' ' if code else '')+v['snippet']['title']
            st = v["status"]
            if navigation_items is not None:
                navigation_items[v["id"]] = {
                    "privacy":st["privacyStatus"], "publish_at":st.get("publishAt"),
                    "published_at":v["snippet"]["publishedAt"], "title":v["snippet"]["title"],
                }
            if st["privacyStatus"] == "public":
                when = kst_day(v["snippet"]["publishedAt"])
                pub = datetime.datetime.fromisoformat(v["snippet"]["publishedAt"].replace("Z", "+00:00"))
                if datetime.timedelta(minutes=30) <= now - pub <= datetime.timedelta(days=7):
                    recent.append((v["id"], title, v["snippet"]["channelId"]))
            elif st.get("publishAt"):
                when = kst_day(st["publishAt"])
            else:
                continue                                  # 예약 없는 비공개(옛 판 등)는 세지 않음
            if when in per:
                per[when].append(title)
    return per, recent


def missing_comments(recent, work=None):
    """공개된 영상 중 채널 본인 댓글이 없는 것(제목, id) 목록"""
    out = []
    for vid, title, ch in recent:
        # Use the scheduler's complete top-level/reply pagination and author check.
        # This reader never calls process() or any POST method.
        root = Path(work) if work else Path(os.environ.get("EZ_HOME", "/home/claude")) / "ezenglab-work"
        spec = importlib.util.spec_from_file_location("daily_comment_reader", root / "우체통/youtube_comments.py")
        module = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(module)
        reader = module.Comments(root.parent, yt, lambda: datetime.datetime.now(KST))
        if reader.existing(vid) is None:
            out.append(f"{title} ({vid})")
            enqueue(root, vid, "daily_check")
    return out


def instagram_records():
    base = Path(os.environ['EZ_HOME'])
    modules = base / 'ezenglab-work/우체통'
    if not (modules / 'instagram_daily.py').is_file():
        raise FileNotFoundError('인스타 읽기 영수증 도구 미설치')
    sys.path.insert(0, str(modules))
    import instagram_daily
    return base, instagram_daily


def instagram_days(start):
    try:
        base, records = instagram_records()
        return records.days(base, start)
    except (ImportError, OSError, RuntimeError, ValueError, KeyError) as error:
        return None, '인스타 보관 영수증 조회 실패 · ' + type(error).__name__


def instagram_budget(when):
    try:
        base, records = instagram_records()
        return records.budget_alert(base, when)
    except Exception as error:
        return {'alert': False, 'error': type(error).__name__}


def release_readback(today):
    """Use the publisher's same platform reader; never a second authoring route."""
    base = Path(os.environ.get('EZ_HOME', '/home/ezworker/ez'))
    private = base/'ezenglab-work/우체통/publisher_followup.py'
    spec = importlib.util.spec_from_file_location('daily_release_readback', private)
    module = importlib.util.module_from_spec(spec); spec.loader.exec_module(module)
    return module.Observer(base, notify=True).postcheck(today, retry=False, send=True)


def publication_check(prevention=None, delivery=None):
    days = int(sys.argv[sys.argv.index("--days") + 1]) if "--days" in sys.argv else 14
    today = datetime.datetime.now(KST).date()
    navigation_items = {}
    yt_per, recent = youtube_days(today, days, navigation_items)
    empty = [d.isoformat() for d, v in yt_per.items() if not v]
    for d, v in yt_per.items():
        print(d.isoformat(), "유튜브", len(v), "·", " / ".join(t[:30] for t in v) if v else "★ 빈 날")
    ig, err = instagram_days(today)
    ig_today = ig.get(today, 0) if ig is not None else None
    ig_yday = ig.get(today - datetime.timedelta(1), 0) if ig is not None else None
    print("인스타 오늘", ig_today, "어제", ig_yday, err)
    release = release_readback(today)
    current_ids = {row['video_id'] for row in release.get('youtube', [])}
    no_comment = missing_comments([row for row in recent if row[0] not in current_ids])
    no_comment += [row['video_id'] for row in release.get('youtube', []) if row.get('due', True) and not row.get('ok')]
    for t in no_comment:
        print("★ 댓글 빠짐:", t)
    now = datetime.datetime.now(KST)
    budget = instagram_budget(now)
    late = now.hour >= 20                                 # 19시 공개 뒤에만 오늘 인스타를 따진다
    out = {"날짜": today.isoformat(), "유튜브 빈 날": empty, "인스타 오늘": ig_today, "인스타 어제": ig_yday,
           "인스타 오류": err, "다음 빈 날": empty[0] if empty else None, "댓글 빠짐": no_comment,
           "공개 후속": release,"오류대장":prevention}
    out["우체통 전달 점검"] = delivery
    out["인스타 전날 호출"] = budget
    if budget.get("alert"):
        print("★ 인스타 API 호출 수 확인 필요", budget["calls"])
    release_due = late and bool(release.get('youtube') or release.get('instagram') or release.get('errors'))
    out["인스타 승인 슬롯"] = bool(release.get('instagram'))
    out["인스타 빠짐"] = late and out["인스타 승인 슬롯"] and ig_today == 0
    problem = bool(empty) or bool(err) or out["인스타 빠짐"] or bool(no_comment) or (release_due and not release.get('complete'))
    problem = problem or budget.get("alert", False) or bool(prevention and prevention.get('problem'))
    problem = problem or bool(delivery and delivery.get('problem'))
    work = Path(os.environ.get('EZ_HOME', '/home/ezworker/ez'))/'ezenglab-work'
    if (work/'업로드/최종화면_현황.json').is_file():
        sys.path.insert(0, str(work/'우체통'))
        try:
            import youtube_navigation
            navigation = youtube_navigation.audit(work, navigation_items)
            out["유튜브 연결 확인"] = navigation
            if navigation["findings"]:
                problem = True
                print("★ 유튜브 연결 확인 필요", "롱폼", navigation["long"], "쇼츠", navigation["short"])
                try:
                    navigation["notice_event"] = youtube_navigation.emit_daily(work, navigation)
                except Exception as error:
                    navigation["notice_error"] = type(error).__name__
        except (ImportError, OSError, ValueError, KeyError, TypeError) as error:
            out["유튜브 연결 확인"] = {"error":type(error).__name__}
            problem = True
    out["문제"] = problem
    print(json.dumps(out, ensure_ascii=False))
    sys.exit(1 if problem else 0)


def shared_publication_check(work, prevention, delivery):
    script = work/'클라우드/일일점검.py'
    if not script.is_file():
        result = {'상태':'받음','판정':'공유 영수증 도구 동기화 대기','팀장님 조치':None,
                  '오류대장':prevention,'우체통 전달 점검':delivery}
        print(json.dumps(result,ensure_ascii=False))
        return
    spec = importlib.util.spec_from_file_location('shared_publication_daily', script)
    reader = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(reader)
    days = int(sys.argv[sys.argv.index('--days')+1]) if '--days' in sys.argv else 14
    sys.exit(reader.render(work, days=days, prevention=prevention, delivery=delivery))


def main():
    # 게시/댓글 조회 실패로 중단되더라도 오류 재검사는 먼저 한 번 실행합니다.
    work=Path(os.environ.get('EZ_HOME','/home/ezworker/ez'))/'ezenglab-work'
    report_only = '--report-only' in sys.argv
    sys.path.insert(0,str(work/'우체통'))
    try:
        from error_ledger_daily import run_daily
        prevention=run_daily(work, report_only=report_only)
    except Exception as error:
        prevention={'problem':True,'state':'오류대장 재검사 실행 실패','reason':type(error).__name__}
    try:
        sys.path.insert(0, str(work/'서버'))
        from relay_daily import run_daily as delivery_check
        delivery = delivery_check(work, report_only=report_only)
    except Exception as error:
        delivery = {'problem':True,'state':'전달 점검 실행 실패','reason':type(error).__name__}
    print(json.dumps({'오류대장':prevention,'우체통 전달 점검':delivery},ensure_ascii=False))
    shared_publication_check(work, prevention, delivery)


if __name__ == "__main__":
    main()
