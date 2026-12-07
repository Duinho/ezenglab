import contextlib,datetime as dt,importlib.util,io,json,os,sys,tempfile,unittest,types
from pathlib import Path
from unittest import mock
P=Path(__file__).with_name('daily_check.py')
with mock.patch.dict(sys.modules,{'youtube_upload':types.ModuleType('youtube_upload')}):
 spec=importlib.util.spec_from_file_location('candidate_daily',P);d=importlib.util.module_from_spec(spec);spec.loader.exec_module(d)
class DailyTests(unittest.TestCase):
 def run_daily(self,release,ig_count=1):
  today=dt.datetime.now(d.KST).date();out=io.StringIO()
  with tempfile.TemporaryDirectory() as temp, mock.patch.dict(os.environ,{'EZ_HOME':temp}), mock.patch.object(d,'instagram_budget',return_value={'alert':False}), mock.patch.object(d,'youtube_days',return_value=({today:['approved']},[])),mock.patch.object(d,'instagram_days',return_value=({today:ig_count},'')),mock.patch.object(d,'release_readback',return_value=release),mock.patch.object(d,'missing_comments',return_value=[]),mock.patch.object(d.datetime,'datetime',wraps=dt.datetime) as clock,contextlib.redirect_stdout(out):
   clock.now.return_value=dt.datetime.combine(today,dt.time(20,1),d.KST)
   with self.assertRaises(SystemExit) as e:d.publication_check()
  return e.exception.code,json.loads(out.getvalue().splitlines()[-1])
 def test_aggregate_instagram_other_post_cannot_hide_missing_approved_reel(self):
  code,result=self.run_daily({'complete':False,'youtube':[{'video_id':'v','ok':True}],'instagram':[{'id':'slot','ok':False}],'errors':[{'code':'instagram:slot'}]})
  self.assertEqual(code,1);self.assertTrue(result['문제']);self.assertEqual(result['인스타 오늘'],1)
 def test_existing_reel_cannot_hide_missing_instagram_comment(self):
  code,result=self.run_daily({'complete':False,'youtube':[{'video_id':'v','ok':True}],'instagram':[{'id':'slot','reels':1,'own_comments':0,'ok':False}],'errors':[{'code':'instagram:slot'}]})
  self.assertEqual(code,1)
 def test_long_only_with_no_approved_reel_has_no_instagram_gap(self):
  code,result=self.run_daily({'complete':True,'youtube':[{'video_id':'long','ok':True}],'instagram':[],'errors':[]},ig_count=0)
  self.assertEqual(code,0)
  self.assertFalse(result['인스타 승인 슬롯'])
  self.assertFalse(result['인스타 빠짐'])
 def test_approved_slot_with_no_reel_is_still_reported(self):
  code,result=self.run_daily({'complete':False,'youtube':[{'video_id':'long','ok':True}],'instagram':[{'id':'approved','ok':False}],'errors':[]},ig_count=0)
  self.assertEqual(code,1)
  self.assertTrue(result['인스타 승인 슬롯'])
  self.assertTrue(result['인스타 빠짐'])
 def test_missing_youtube_comment_is_in_shared_result(self):
  code,result=self.run_daily({'complete':False,'youtube':[{'video_id':'v','ok':False}],'errors':[{'code':'youtube:v'}]});self.assertEqual(code,1);self.assertIn('v',result['댓글 빠짐'])
 def test_complete_shared_readback_passes_without_retry_author(self):
  code,result=self.run_daily({'complete':True,'youtube':[{'video_id':'v','ok':True}],'instagram':[{'id':'slot','ok':True}],'errors':[]});self.assertEqual(code,0);self.assertFalse(result['문제'])
 def test_main_uses_the_shared_reader_and_never_enters_platform_reads(self):
  output=io.StringIO()
  with tempfile.TemporaryDirectory() as temp, mock.patch.dict(os.environ,{'EZ_HOME':temp}):
   work=Path(temp)/'ezenglab-work'
   (work/'클라우드').mkdir(parents=True)
   (work/'클라우드/일일점검.py').write_text(
    'def render(work, **kwargs):\n print("shared receipts")\n return 0\n',encoding='utf-8')
   checks=types.ModuleType('error_ledger_daily');checks.run_daily=lambda path:{'problem':False}
   relay=types.ModuleType('relay_daily');relay.run_daily=lambda path:{'problem':False}
   with (mock.patch.dict(sys.modules,{'error_ledger_daily':checks,'relay_daily':relay}),
         mock.patch.object(d,'publication_check',side_effect=AssertionError('live platform path')),
         redirect_argv(), contextlib.redirect_stdout(output)):
    with self.assertRaises(SystemExit) as exit_code:
     d.main()
   self.assertEqual(exit_code.exception.code,0)
   self.assertIn('shared receipts',output.getvalue())
 def test_missing_shared_reader_does_not_fall_back_to_platform(self):
  output=io.StringIO()
  with tempfile.TemporaryDirectory() as temp, contextlib.redirect_stdout(output):
   d.shared_publication_check(Path(temp),None,None)
  result=json.loads(output.getvalue())
  self.assertEqual(result['상태'],'받음')
  self.assertIsNone(result['팀장님 조치'])

def redirect_argv():
 return mock.patch.object(sys,'argv',['daily_check.py'])

if __name__=='__main__':unittest.main()
