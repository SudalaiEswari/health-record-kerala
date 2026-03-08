import { useState, useEffect } from "react";

function generateQRPattern(data) {
  let hash = 0;
  for (let i = 0; i < data.length; i++) { hash = ((hash << 5) - hash) + data.charCodeAt(i); hash |= 0; }
  const size = 21, grid = [];
  for (let r = 0; r < size; r++) {
    const row = [];
    for (let c = 0; c < size; c++) {
      const inFinder = (r < 7 && c < 7) || (r < 7 && c >= 14) || (r >= 14 && c < 7);
      if (inFinder) { const br = r % 7, bc = c % 7; row.push((br===0||br===6||bc===0||bc===6||(br>=2&&br<=4&&bc>=2&&bc<=4))?1:0); }
      else row.push(((hash >> ((r * size + c) % 32)) & 1) ^ ((r + c) % 3 === 0 ? 1 : 0));
    }
    grid.push(row);
  }
  return grid;
}

function QRCode({ value, size = 120 }) {
  const grid = generateQRPattern(value), cellSize = size / 21;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{display:"block"}}>
      <rect width={size} height={size} fill="white"/>
      {grid.map((row,r) => row.map((cell,c) => cell ? <rect key={`${r}-${c}`} x={c*cellSize} y={r*cellSize} width={cellSize} height={cellSize} fill="#1A2B4C"/> : null))}
    </svg>
  );
}

const T = {
  en: { site:"Health Record Kerala", tagline:"Your Health, Always Accessible", mission:"Secure, portable digital health records for every resident of Kerala.", start:"Get Started", login:"Login", reg:"Register", dash:"Dashboard", home:"Home", about:"About", contact:"Contact", faq:"FAQ", privacy:"Privacy Policy", s1:"3.5 Cr+", s1l:"Registered Citizens", s2:"14", s2l:"Districts Covered", s3:"500+", s3l:"Partner Hospitals", s4:"99.9%", s4l:"Uptime Guarantee", f1t:"Secure & Private", f1d:"End-to-end encrypted records protected by government-grade security.", f2t:"Always Accessible", f2d:"Access your complete health history anytime, anywhere.", f3t:"QR Health ID", f3d:"Instant QR-code identification at any partner hospital.", f4t:"Multi-language", f4d:"Full support for English, Malayalam, and Hindi.", ctat:"Join Millions of Keralites", ctas:"Register today and take control of your health journey.", fname:"Full Name", fmob:"Mobile Number", fpass:"Password", femail:"Email (Optional)", fdob:"Date of Birth", fdist:"District", fblood:"Blood Group", sotp:"Send OTP", votp:"Verify OTP", rbtn:"Create Account", lbtn:"Sign In", fp:"Forgot Password?", noacc:"Don't have an account?", haveacc:"Already have an account?", hid:"Your Health ID", upl:"Upload Document", mh:"Medical History", vit:"Vitals", appt:"Appointments", ec:"Emergency Contacts", ps:"Profile Settings", addr:"Add Record", va:"View All", logout:"Logout", welcome:"Welcome", otplbl:"Enter OTP", terms:"I accept the Terms & Conditions", cancel:"Cancel", save:"Save", edit:"Edit", search:"Search records...", sreg:"Registration successful! Health ID generated.", slogin:"Login successful!", sotp2:"OTP sent to your mobile.", ereq:"Please fill all required fields.", helpline:"Helpline: 1800-599-0019", ftag:"A Government of Kerala Initiative" },
  ml: { site:"ഹെൽത്ത് റെക്കോഡ് കേരള", tagline:"നിങ്ങളുടെ ആരോഗ്യം, എല്ലായ്‌പ്പോഴും", mission:"കേരളത്തിലെ എല്ലാ നിവാസികൾക്കും ഡിജിറ്റൽ ആരോഗ്യ രേഖകൾ.", start:"ആരംഭിക്കുക", login:"ലോഗിൻ", reg:"രജിസ്റ്റർ", dash:"ഡാഷ്‌ബോർഡ്", home:"ഹോം", about:"ഞങ്ങളെ കുറിച്ച്", contact:"ബന്ധപ്പെടുക", faq:"FAQ", privacy:"സ്വകാര്യതാ നയം", s1:"3.5 കോടി+", s1l:"രജിസ്റ്റർ ചെയ്ത പൗരന്മാർ", s2:"14", s2l:"ജില്ലകൾ", s3:"500+", s3l:"പങ്കാളി ആശുപത്രികൾ", s4:"99.9%", s4l:"അപ്‌ടൈം", f1t:"സുരക്ഷിതം", f1d:"സർക്കാർ തലത്തിലുള്ള എൻക്രിപ്‌ഷൻ.", f2t:"എല്ലായ്‌പ്പോഴും ആക്സസ്", f2d:"എവിടെ നിന്നും ആരോഗ്യ ചരിത്രം.", f3t:"QR ഹെൽത്ത് ID", f3d:"QR കോഡ് തിരിച്ചറിയൽ.", f4t:"ബഹുഭാഷ", f4d:"മലയാളം, ഇംഗ്ലീഷ്, ഹിന്ദി.", ctat:"കേരളീയരോടൊപ്പം ചേരൂ", ctas:"ഇന്ന് രജിസ്റ്റർ ചെയ്യൂ.", fname:"പൂർണ്ണ പേര്", fmob:"മൊബൈൽ", fpass:"പാസ്‌വേഡ്", femail:"ഇമെയിൽ", fdob:"ജനനത്തീയതി", fdist:"ജില്ല", fblood:"രക്തഗ്രൂപ്പ്", sotp:"OTP അയക്കുക", votp:"OTP സ്ഥിരീകരിക്കുക", rbtn:"അക്കൗണ്ട് സൃഷ്ടിക്കുക", lbtn:"സൈൻ ഇൻ", fp:"പാസ്‌വേഡ് മറന്നോ?", noacc:"അക്കൗണ്ട് ഇല്ലേ?", haveacc:"അക്കൗണ്ട് ഉണ്ടോ?", hid:"ഹെൽത്ത് ID", upl:"അപ്‌ലോഡ്", mh:"ചികിത്സ ചരിത്രം", vit:"വൈറ്റൽസ്", appt:"അപ്പോയിന്റ്‌മെന്റ്", ec:"അടിയന്തര ബന്ധങ്ങൾ", ps:"പ്രൊഫൈൽ", addr:"രേഖ ചേർക്കുക", va:"എല്ലാം കാണുക", logout:"ലോഗൗട്ട്", welcome:"സ്വാഗതം", otplbl:"OTP നൽകുക", terms:"നിബന്ധനകൾ സ്വീകരിക്കുന്നു", cancel:"റദ്ദാക്കുക", save:"സേവ്", edit:"എഡിറ്റ്", search:"തിരയുക...", sreg:"രജിസ്ട്രേഷൻ വിജയകരം!", slogin:"ലോഗിൻ വിജയകരം!", sotp2:"OTP അയച്ചു.", ereq:"എല്ലാ ഫീൽഡുകളും പൂരിപ്പിക്കുക.", helpline:"ഹെൽപ്‌ലൈൻ: 1800-599-0019", ftag:"കേരള സർക്കാർ സംരംഭം" },
  hi: { site:"हेल्थ रिकॉर्ड केरला", tagline:"आपका स्वास्थ्य, हमेशा सुलभ", mission:"केरल के हर निवासी के लिए सुरक्षित डिजिटल स्वास्थ्य रिकॉर्ड।", start:"शुरू करें", login:"लॉगिन", reg:"पंजीकरण", dash:"डैशबोर्ड", home:"होम", about:"हमारे बारे में", contact:"संपर्क", faq:"FAQ", privacy:"गोपनीयता नीति", s1:"3.5 करोड़+", s1l:"पंजीकृत नागरिक", s2:"14", s2l:"जिले", s3:"500+", s3l:"अस्पताल", s4:"99.9%", s4l:"अपटाइम", f1t:"सुरक्षित", f1d:"सरकारी स्तर की एन्क्रिप्शन।", f2t:"हमेशा सुलभ", f2d:"कहीं से भी रिकॉर्ड देखें।", f3t:"QR हेल्थ ID", f3d:"QR कोड पहचान।", f4t:"बहुभाषी", f4d:"हिन्दी, मलयालम, अंग्रेजी।", ctat:"लाखों केरलवासियों से जुड़ें", ctas:"आज ही पंजीकरण करें।", fname:"पूरा नाम", fmob:"मोबाइल", fpass:"पासवर्ड", femail:"ईमेल", fdob:"जन्म तिथि", fdist:"जिला", fblood:"रक्त समूह", sotp:"OTP भेजें", votp:"OTP सत्यापित करें", rbtn:"खाता बनाएं", lbtn:"साइन इन", fp:"पासवर्ड भूल गए?", noacc:"खाता नहीं है?", haveacc:"खाता है?", hid:"हेल्थ ID", upl:"अपलोड", mh:"चिकित्सा इतिहास", vit:"वाइटल्स", appt:"अपॉइंटमेंट", ec:"आपातकालीन संपर्क", ps:"प्रोफ़ाइल", addr:"रिकॉर्ड जोड़ें", va:"सभी देखें", logout:"लॉगआउट", welcome:"स्वागत", otplbl:"OTP दर्ज करें", terms:"नियम स्वीकार करता हूं", cancel:"रद्द करें", save:"सहेजें", edit:"संपादित", search:"खोजें...", sreg:"पंजीकरण सफल!", slogin:"लॉगिन सफल!", sotp2:"OTP भेजा गया।", ereq:"सभी फ़ील्ड भरें।", helpline:"हेल्पलाइन: 1800-599-0019", ftag:"केरल सरकार की पहल" }
};

const DISTRICTS = ["Thiruvananthapuram","Kollam","Pathanamthitta","Alappuzha","Kottayam","Idukki","Ernakulam","Thrissur","Palakkad","Malappuram","Kozhikode","Wayanad","Kannur","Kasaragod"];
const BLOOD_GROUPS = ["A+","A-","B+","B-","AB+","AB-","O+","O-"];
const genID = (n) => `KL${new Date().getFullYear().toString().slice(-2)}${Math.floor(100000+Math.random()*900000)}`;

const RECORDS = [
  {id:1,title:"Blood Test Report",type:"Lab Report",date:"2024-12-10",hospital:"KIMS Hospital, TVM",icon:"🧪",color:"#EEF6FF"},
  {id:2,title:"Chest X-Ray",type:"Radiology",date:"2024-11-22",hospital:"Medical College, EKM",icon:"🫁",color:"#FFF4EE"},
  {id:3,title:"Prescription – Diabetes",type:"Prescription",date:"2024-10-05",hospital:"Govt. General Hospital",icon:"💊",color:"#F0FFF4"},
  {id:4,title:"Echocardiogram",type:"Cardiology",date:"2024-09-14",hospital:"Amrita Hospital, Kochi",icon:"❤️",color:"#FFF0F0"},
];

const css = `
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{--navy:#1A2B4C;--navyd:#111d33;--navyl:#243a63;--teal:#00ACC1;--teall:#26C6DA;--coral:#FF6B6B;--g50:#F5F7FA;--g100:#EEF1F6;--g200:#DDE3EE;--g400:#94A3B8;--g600:#64748B;--g800:#1E293B;--shd:0 4px 16px rgba(26,43,76,.12)}
html{scroll-behavior:smooth}
body{font-family:'Sora',sans-serif;background:var(--g50);color:var(--g800);line-height:1.6;margin:0}
.nav{position:fixed;top:0;left:0;right:0;z-index:1000;background:rgba(26,43,76,.97);backdrop-filter:blur(20px);border-bottom:1px solid rgba(255,255,255,.08);padding:0 20px;height:64px;display:flex;align-items:center;justify-content:space-between;gap:12px}
.nlogo{display:flex;align-items:center;gap:9px;cursor:pointer;flex-shrink:0}
.nlogo-icon{width:36px;height:36px;background:linear-gradient(135deg,var(--teal),#0097A7);border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:17px}
.nlogo-txt{color:#fff;font-weight:700;font-size:15px;white-space:nowrap}
.nlinks{display:flex;align-items:center;gap:2px}
.nlink{background:none;border:none;color:rgba(255,255,255,.7);font-family:'Sora',sans-serif;font-size:13px;font-weight:500;padding:7px 12px;border-radius:7px;cursor:pointer;transition:all .2s;white-space:nowrap}
.nlink:hover,.nlink.active{color:#fff;background:rgba(255,255,255,.08)}
.nlink.active{color:var(--teal)}
.nactions{display:flex;align-items:center;gap:8px;flex-shrink:0}
.langb{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.15);color:#fff;font-family:'Sora',sans-serif;font-size:11px;font-weight:700;padding:5px 10px;border-radius:7px;cursor:pointer;transition:all .2s;letter-spacing:.5px}
.langb:hover{background:rgba(255,255,255,.18)}
.bp{background:linear-gradient(135deg,var(--teal),#0097A7);color:#fff;border:none;font-family:'Sora',sans-serif;font-weight:600;font-size:13px;padding:9px 18px;border-radius:9px;cursor:pointer;transition:all .2s;box-shadow:0 4px 14px rgba(0,172,193,.35);white-space:nowrap}
.bp:hover{transform:translateY(-1px);box-shadow:0 6px 20px rgba(0,172,193,.45)}
.bs{background:rgba(255,255,255,.1);color:#fff;border:1px solid rgba(255,255,255,.2);font-family:'Sora',sans-serif;font-weight:500;font-size:13px;padding:9px 18px;border-radius:9px;cursor:pointer;transition:all .2s;white-space:nowrap}
.bs:hover{background:rgba(255,255,255,.18)}
.hero{min-height:100vh;background:linear-gradient(135deg,var(--navyd) 0%,var(--navy) 50%,#1a3a5c 100%);display:flex;align-items:center;position:relative;overflow:hidden;padding-top:64px}
.hero-bg{position:absolute;inset:0;background:radial-gradient(ellipse 80% 60% at 70% 50%,rgba(0,172,193,.12) 0%,transparent 70%),radial-gradient(ellipse 40% 40% at 20% 80%,rgba(0,172,193,.06) 0%,transparent 60%)}
.hero-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px);background-size:60px 60px}
.hero-wrap{position:relative;max-width:1100px;margin:0 auto;padding:80px 24px;display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center;width:100%}
.hbadge{display:inline-flex;align-items:center;gap:7px;background:rgba(0,172,193,.15);border:1px solid rgba(0,172,193,.3);color:var(--teall);font-size:11px;font-weight:600;padding:7px 14px;border-radius:100px;margin-bottom:20px;letter-spacing:.5px}
.hbdot{width:6px;height:6px;background:var(--teal);border-radius:50%;animation:pulse 2s infinite}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.6;transform:scale(1.4)}}
.htitle{font-size:clamp(38px,5vw,68px);font-weight:800;color:#fff;line-height:1.1;letter-spacing:-2px;margin-bottom:6px}
.htacc{color:var(--teal);display:block}
.hsub{font-size:clamp(24px,3vw,38px);font-weight:300;color:rgba(255,255,255,.55);letter-spacing:-1px;margin-bottom:20px}
.hdesc{font-size:16px;color:rgba(255,255,255,.65);line-height:1.7;margin-bottom:32px;max-width:460px}
.hcta{display:flex;gap:12px;flex-wrap:wrap}
.bhp{background:linear-gradient(135deg,var(--teal),#0097A7);color:#fff;border:none;font-family:'Sora',sans-serif;font-weight:700;font-size:15px;padding:15px 28px;border-radius:11px;cursor:pointer;transition:all .3s;box-shadow:0 8px 28px rgba(0,172,193,.4);display:flex;align-items:center;gap:7px}
.bhp:hover{transform:translateY(-2px);box-shadow:0 12px 36px rgba(0,172,193,.5)}
.bhs{background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(255,255,255,.2);font-family:'Sora',sans-serif;font-weight:600;font-size:15px;padding:15px 28px;border-radius:11px;cursor:pointer;transition:all .3s;display:flex;align-items:center;gap:7px}
.bhs:hover{background:rgba(255,255,255,.15)}
.hcard{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:22px;padding:28px;width:320px;backdrop-filter:blur(20px);box-shadow:0 24px 60px rgba(0,0,0,.3);animation:float 6s ease-in-out infinite}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
.hch{display:flex;align-items:center;justify-content:space-between;margin-bottom:20px}
.hclogo{display:flex;align-items:center;gap:7px;color:var(--teal);font-weight:700;font-size:12px}
.hcgov{color:rgba(255,255,255,.35);font-size:10px;text-align:right;line-height:1.4}
.hcav{width:54px;height:54px;border-radius:50%;background:linear-gradient(135deg,var(--teal),#0097A7);display:flex;align-items:center;justify-content:center;font-size:22px;margin-bottom:10px}
.hcname{color:#fff;font-weight:700;font-size:17px}
.hcid{color:var(--teal);font-size:12px;font-weight:600;font-family:monospace;margin-bottom:16px}
.hcinfo{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px}
.hcii label{color:rgba(255,255,255,.35);font-size:9px;font-weight:500;text-transform:uppercase;letter-spacing:.5px}
.hcii span{color:rgba(255,255,255,.9);font-size:13px;font-weight:600;display:block}
.hcfoot{display:flex;justify-content:space-between;align-items:flex-end}
.hcblood{background:rgba(255,107,107,.15);border:1px solid rgba(255,107,107,.3);color:#FF6B6B;font-weight:700;font-size:17px;padding:7px 14px;border-radius:9px}
.stats{background:var(--navy);padding:52px 24px}
.stats-in{max-width:1100px;margin:0 auto;display:grid;grid-template-columns:repeat(4,1fr);gap:24px}
.snum{font-size:40px;font-weight:800;color:var(--teal);letter-spacing:-2px;line-height:1;text-align:center}
.slbl{color:rgba(255,255,255,.5);font-size:12px;font-weight:500;margin-top:5px;text-align:center}
.feats{padding:90px 24px;background:var(--g50)}
.sh{text-align:center;margin-bottom:56px}
.stag{display:inline-block;background:rgba(0,172,193,.1);color:var(--teal);font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;padding:5px 14px;border-radius:100px;margin-bottom:14px}
.stitle{font-size:clamp(28px,4vw,44px);font-weight:800;color:var(--navy);letter-spacing:-1.5px;line-height:1.15}
.sdesc{color:var(--g600);font-size:16px;margin-top:10px;max-width:520px;margin-left:auto;margin-right:auto}
.fg{max-width:1100px;margin:0 auto;display:grid;grid-template-columns:repeat(4,1fr);gap:22px}
.fc{background:#fff;border-radius:14px;padding:28px 24px;box-shadow:0 1px 3px rgba(26,43,76,.08);border:1px solid var(--g100);transition:all .3s;position:relative;overflow:hidden}
.fc::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--teal),var(--teall));transform:scaleX(0);transition:transform .3s}
.fc:hover{transform:translateY(-4px);box-shadow:var(--shd)}
.fc:hover::before{transform:scaleX(1)}
.fci{width:48px;height:48px;background:rgba(0,172,193,.1);border-radius:13px;display:flex;align-items:center;justify-content:center;font-size:22px;margin-bottom:18px}
.fct{font-size:16px;font-weight:700;color:var(--navy);margin-bottom:9px}
.fcd{font-size:13px;color:var(--g600);line-height:1.6}
.ctas{background:linear-gradient(135deg,var(--navyd),var(--navy));padding:90px 24px;text-align:center;position:relative;overflow:hidden}
.ctabg{position:absolute;inset:0;background:radial-gradient(ellipse 60% 80% at 50% 50%,rgba(0,172,193,.1) 0%,transparent 70%)}
.ctac{position:relative;max-width:560px;margin:0 auto}
.ctat{font-size:clamp(28px,4vw,48px);font-weight:800;color:#fff;letter-spacing:-1.5px;line-height:1.15;margin-bottom:14px}
.ctasub{color:rgba(255,255,255,.6);font-size:16px;margin-bottom:32px}
.ctaac{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
.footer{background:var(--navyd);color:rgba(255,255,255,.6);padding:52px 24px 28px}
.fi{max-width:1100px;margin:0 auto}
.fgrid{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:40px;margin-bottom:40px}
.fbrand h3{color:#fff;font-weight:700;font-size:17px;margin-bottom:10px}
.fbrand p{font-size:13px;line-height:1.7}
.fcol h4{color:rgba(255,255,255,.9);font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;margin-bottom:14px}
.flink{display:block;font-size:13px;color:rgba(255,255,255,.45);cursor:pointer;margin-bottom:8px;transition:color .2s;background:none;border:none;text-align:left;font-family:'Sora',sans-serif;padding:0}
.flink:hover{color:var(--teal)}
.fbot{border-top:1px solid rgba(255,255,255,.08);padding-top:24px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;font-size:12px}
.fhl{display:flex;align-items:center;gap:7px;color:var(--teal);font-weight:600;font-size:13px;margin-top:14px}
.auth-pg{min-height:100vh;background:linear-gradient(135deg,var(--navyd),var(--navy));display:flex;align-items:center;justify-content:center;padding:84px 24px 40px}
.auth-card{background:#fff;border-radius:22px;width:100%;max-width:460px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.25)}
.auth-hdr{background:linear-gradient(135deg,var(--navyd),var(--navy));padding:28px 32px}
.auth-hdr-logo{display:flex;align-items:center;gap:9px;margin-bottom:20px;cursor:pointer}
.auth-hdr-logo-ic{width:33px;height:33px;background:linear-gradient(135deg,var(--teal),#0097A7);border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:16px}
.auth-hdr-logo-tx{color:#fff;font-weight:700;font-size:14px}
.auth-hdr h2{color:#fff;font-size:26px;font-weight:800;letter-spacing:-.5px;margin-bottom:5px}
.auth-hdr p{color:rgba(255,255,255,.55);font-size:13px}
.auth-body{padding:28px 32px}
.fg2{margin-bottom:16px}
.fl{display:block;font-size:12px;font-weight:600;color:var(--navy);margin-bottom:6px;letter-spacing:.2px}
.fi2{width:100%;border:1.5px solid var(--g200);border-radius:9px;padding:11px 14px;font-family:'Sora',sans-serif;font-size:13px;color:var(--g800);transition:all .2s;outline:none;background:var(--g50)}
.fi2:focus{border-color:var(--teal);background:#fff;box-shadow:0 0 0 3px rgba(0,172,193,.1)}
.fi2::placeholder{color:var(--g400)}
.frow{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.fsel{width:100%;border:1.5px solid var(--g200);border-radius:9px;padding:11px 14px;font-family:'Sora',sans-serif;font-size:13px;color:var(--g800);background:var(--g50);outline:none;cursor:pointer;transition:all .2s;-webkit-appearance:none;appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%2364748B' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 12px center}
.fsel:focus{border-color:var(--teal);box-shadow:0 0 0 3px rgba(0,172,193,.1)}
.orow{display:flex;gap:9px}
.orow .fi2{flex:1}
.botpb{background:var(--navy);color:#fff;border:none;font-family:'Sora',sans-serif;font-weight:600;font-size:11px;padding:11px 14px;border-radius:9px;cursor:pointer;white-space:nowrap;transition:all .2s}
.botpb:hover{background:var(--navyl)}
.botpb:disabled{opacity:.6;cursor:not-allowed}
.cbrow{display:flex;align-items:flex-start;gap:9px}
.cbrow input{margin-top:3px;width:15px;height:15px;accent-color:var(--teal);cursor:pointer}
.cbrow label{font-size:12px;color:var(--g600);cursor:pointer}
.bfull{width:100%;background:linear-gradient(135deg,var(--teal),#0097A7);color:#fff;border:none;font-family:'Sora',sans-serif;font-weight:700;font-size:14px;padding:14px;border-radius:10px;cursor:pointer;transition:all .2s;box-shadow:0 6px 20px rgba(0,172,193,.35);margin-top:6px}
.bfull:hover{transform:translateY(-1px);box-shadow:0 10px 28px rgba(0,172,193,.45)}
.authf{display:flex;justify-content:space-between;align-items:center;margin-top:18px;padding-top:18px;border-top:1px solid var(--g100)}
.asw{font-size:12px;color:var(--g600)}
.asw button{background:none;border:none;color:var(--teal);font-family:'Sora',sans-serif;font-weight:600;cursor:pointer}
.fpl{background:none;border:none;color:var(--g400);font-family:'Sora',sans-serif;font-size:12px;cursor:pointer}
.fpl:hover{color:var(--teal)}
.alert{padding:11px 14px;border-radius:9px;font-size:12px;font-weight:500;margin-bottom:14px}
.al-s{background:rgba(0,172,193,.1);border:1px solid rgba(0,172,193,.2);color:#007B8A}
.al-e{background:rgba(255,107,107,.1);border:1px solid rgba(255,107,107,.2);color:#C0392B}
.dash{min-height:100vh;background:var(--g50);padding-top:64px}
.dlayout{display:flex}
.sidebar{width:250px;background:#fff;border-right:1px solid var(--g200);min-height:calc(100vh - 64px);padding:24px 14px;position:sticky;top:64px;height:calc(100vh - 64px);overflow-y:auto;flex-shrink:0}
.sbu{display:flex;align-items:center;gap:10px;padding:14px;background:var(--g50);border-radius:9px;margin-bottom:20px}
.sbav{width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,var(--teal),#0097A7);display:flex;align-items:center;justify-content:center;font-size:17px;color:#fff;font-weight:700;flex-shrink:0}
.sbn{font-weight:700;font-size:13px;color:var(--navy)}
.sbid{font-size:10px;color:var(--teal);font-weight:600;font-family:monospace}
.sbmenu{display:flex;flex-direction:column;gap:2px}
.sbi{display:flex;align-items:center;gap:9px;padding:10px 13px;border-radius:9px;border:none;background:none;font-family:'Sora',sans-serif;font-size:13px;font-weight:500;color:var(--g600);cursor:pointer;transition:all .2s;width:100%;text-align:left}
.sbi:hover{background:var(--g50);color:var(--navy)}
.sbi.active{background:rgba(0,172,193,.1);color:var(--teal);font-weight:600}
.dc{flex:1;padding:32px;min-width:0}
.dg{margin-bottom:28px}
.dg h1{font-size:26px;font-weight:800;color:var(--navy);letter-spacing:-.5px}
.dg p{color:var(--g600);font-size:14px;margin-top:3px}
.dtop{display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:18px;margin-bottom:22px}
.hidc{background:linear-gradient(135deg,var(--navyd) 0%,var(--navy) 60%,#1a3a5c 100%);border-radius:14px;padding:24px;color:#fff;position:relative;overflow:hidden}
.hidc::after{content:'';position:absolute;top:-40px;right:-40px;width:150px;height:150px;background:rgba(0,172,193,.1);border-radius:50%}
.hidl{font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:rgba(255,255,255,.45);margin-bottom:5px}
.hidn{font-size:20px;font-weight:800;color:var(--teal);font-family:monospace;letter-spacing:2px;margin-bottom:14px}
.hidname{font-weight:700;font-size:14px;margin-bottom:3px}
.hidm{font-size:11px;color:rgba(255,255,255,.45)}
.hidqr{position:absolute;right:16px;bottom:16px;background:#fff;border-radius:7px;padding:5px}
.stc{background:#fff;border-radius:14px;padding:22px;border:1px solid var(--g100);box-shadow:0 1px 3px rgba(26,43,76,.08)}
.stci{width:40px;height:40px;border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:19px;margin-bottom:14px}
.stcv{font-size:30px;font-weight:800;color:var(--navy);letter-spacing:-1px}
.stcl{font-size:12px;color:var(--g600);margin-top:3px}
.dsec{margin-bottom:24px}
.dsh{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.dsh h2{font-size:17px;font-weight:700;color:var(--navy)}
.bsm{background:rgba(0,172,193,.1);color:var(--teal);border:none;font-family:'Sora',sans-serif;font-weight:600;font-size:12px;padding:7px 14px;border-radius:7px;cursor:pointer;transition:all .2s}
.bsm:hover{background:rgba(0,172,193,.2)}
.rl{display:flex;flex-direction:column;gap:9px}
.ri{background:#fff;border:1px solid var(--g100);border-radius:9px;padding:14px 18px;display:flex;align-items:center;gap:14px;transition:all .2s;cursor:pointer}
.ri:hover{border-color:var(--teal);box-shadow:var(--shd)}
.ric{width:38px;height:38px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:17px;flex-shrink:0}
.rii{flex:1}
.rit{font-weight:600;font-size:13px;color:var(--navy)}
.rim{font-size:11px;color:var(--g400);margin-top:2px}
.ribadge{background:rgba(0,172,193,.1);color:var(--teal);font-size:10px;font-weight:600;padding:3px 9px;border-radius:5px}
.vg{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.vc{background:#fff;border:1px solid var(--g100);border-radius:9px;padding:18px;text-align:center}
.vci{font-size:22px;margin-bottom:7px}
.vcv{font-size:20px;font-weight:800;color:var(--navy);letter-spacing:-.5px}
.vcu{font-size:10px;color:var(--g400);font-weight:500}
.vcl{font-size:11px;color:var(--g600);margin-top:3px}
.upar{background:#fff;border:2px dashed var(--g200);border-radius:14px;padding:36px;text-align:center;cursor:pointer;transition:all .2s}
.upar:hover{border-color:var(--teal);background:rgba(0,172,193,.02)}
.modal-ov{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:2000;display:flex;align-items:center;justify-content:center;padding:24px;backdrop-filter:blur(4px)}
.modal{background:#fff;border-radius:20px;width:100%;max-width:500px;max-height:85vh;overflow-y:auto;box-shadow:0 20px 60px rgba(0,0,0,.3)}
.mhdr{padding:22px 26px;border-bottom:1px solid var(--g100);display:flex;justify-content:space-between;align-items:center}
.mhdr h3{font-size:17px;font-weight:700;color:var(--navy)}
.mclose{background:none;border:none;font-size:18px;cursor:pointer;color:var(--g400)}
.mbody{padding:26px}
.mfoot{padding:18px 26px;border-top:1px solid var(--g100);display:flex;justify-content:flex-end;gap:9px}
.bout{background:none;border:1.5px solid var(--g200);color:var(--g600);font-family:'Sora',sans-serif;font-weight:600;font-size:13px;padding:9px 18px;border-radius:9px;cursor:pointer;transition:all .2s}
.bsave{background:linear-gradient(135deg,var(--teal),#0097A7);color:#fff;border:none;font-family:'Sora',sans-serif;font-weight:600;font-size:13px;padding:9px 22px;border-radius:9px;cursor:pointer}
.bsave:hover{box-shadow:0 4px 14px rgba(0,172,193,.4)}
.cpg{min-height:100vh;padding-top:64px}
.chero{background:linear-gradient(135deg,var(--navyd),var(--navy));padding:72px 24px;text-align:center}
.chero h1{font-size:clamp(28px,4vw,48px);font-weight:800;color:#fff;letter-spacing:-1.5px;margin-bottom:10px}
.chero p{color:rgba(255,255,255,.55);font-size:16px;max-width:520px;margin:0 auto}
.cbody{max-width:860px;margin:0 auto;padding:56px 24px}
.csec{margin-bottom:44px}
.csec h2{font-size:22px;font-weight:700;color:var(--navy);margin-bottom:14px;padding-bottom:10px;border-bottom:2px solid var(--g100)}
.csec p{color:var(--g600);font-size:14px;line-height:1.8;margin-bottom:10px}
.faqitem{background:#fff;border:1px solid var(--g100);border-radius:9px;margin-bottom:10px;overflow:hidden}
.faqq{width:100%;background:none;border:none;font-family:'Sora',sans-serif;font-size:14px;font-weight:600;color:var(--navy);padding:18px 22px;text-align:left;cursor:pointer;display:flex;justify-content:space-between;align-items:center}
.faqa{padding:0 22px 18px;color:var(--g600);font-size:13px;line-height:1.7}
.cgrid{display:grid;grid-template-columns:1fr 1fr;gap:28px}
.cinfo{background:var(--navy);border-radius:14px;padding:36px;color:#fff}
.cinfo h2{font-size:22px;font-weight:700;margin-bottom:22px}
.cii{display:flex;gap:13px;margin-bottom:18px}
.cic{width:38px;height:38px;background:rgba(255,255,255,.1);border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:17px;flex-shrink:0}
.cit h4{font-size:11px;color:rgba(255,255,255,.45);margin-bottom:3px}
.cit p{font-size:14px;font-weight:600}
.cfc{background:#fff;border-radius:14px;padding:36px;border:1px solid var(--g100)}
.cfc h2{font-size:22px;font-weight:700;color:var(--navy);margin-bottom:22px}
textarea.fi2{resize:vertical}
@keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
.fade{animation:fadeUp .4s ease both}
@media(max-width:1024px){.fg{grid-template-columns:repeat(2,1fr)}.stats-in{grid-template-columns:repeat(2,1fr)}.fgrid{grid-template-columns:1fr 1fr}.dtop{grid-template-columns:1fr 1fr}.vg{grid-template-columns:repeat(2,1fr)}.cgrid{grid-template-columns:1fr}}
@media(max-width:768px){.nlinks{display:none}.hero-wrap{grid-template-columns:1fr;gap:32px;padding:52px 20px}.hcard{display:none}.fg{grid-template-columns:1fr}.frow{grid-template-columns:1fr}.dlayout{flex-direction:column}.sidebar{width:100%;min-height:auto;position:static;height:auto}.sbmenu{flex-direction:row;flex-wrap:wrap}.dtop{grid-template-columns:1fr}.fgrid{grid-template-columns:1fr;gap:18px}}
@media(max-width:480px){.stats-in{grid-template-columns:1fr 1fr}.dc{padding:18px 14px}.auth-body{padding:22px 20px}.vg{grid-template-columns:1fr 1fr}}
::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:var(--g200);border-radius:4px}
`;

function Navbar({ page, setPage, lang, setLang, user, onLogout, t }) {
  const ls = ["en","ml","hi"];
  return (
    <nav className="nav">
      <div className="nlogo" onClick={() => setPage("home")}>
        <div className="nlogo-icon">🏥</div>
        <span className="nlogo-txt">{t.site}</span>
      </div>
      <div className="nlinks">
        {[["home",t.home],["about",t.about],["contact",t.contact],["faq",t.faq]].map(([p,l]) => (
          <button key={p} className={`nlink${page===p?" active":""}`} onClick={() => setPage(p)}>{l}</button>
        ))}
      </div>
      <div className="nactions">
        <button className="langb" onClick={() => setLang(ls[(ls.indexOf(lang)+1)%3])}>{lang.toUpperCase()}</button>
        {user ? <>
          <button className="bs" onClick={() => setPage("dashboard")}>{t.dash}</button>
          <button className="bp" onClick={onLogout}>{t.logout}</button>
        </> : <>
          <button className="bs" onClick={() => setPage("login")}>{t.login}</button>
          <button className="bp" onClick={() => setPage("reg")}>{t.reg}</button>
        </>}
      </div>
    </nav>
  );
}

function Home({ setPage, t }) {
  return (
    <div>
      <section className="hero">
        <div className="hero-bg"/><div className="hero-grid"/>
        <div className="hero-wrap">
          <div>
            <div className="hbadge"><span className="hbdot"/>Government of Kerala Initiative</div>
            <h1 className="htitle">{t.heroTitle || "Digital Health Records"}<span className="htacc">Kerala</span></h1>
            <div className="hsub">{t.heroSub || "for Every Keralite"}</div>
            <p className="hdesc">{t.mission}</p>
            <div className="hcta">
              <button className="bhp" onClick={() => setPage("reg")}>{t.start} →</button>
              <button className="bhs" onClick={() => setPage("login")}>🔑 {t.login}</button>
            </div>
          </div>
          <div style={{display:"flex",justifyContent:"center"}}>
            <div className="hcard">
              <div className="hch">
                <div className="hclogo">🏥 Health Record Kerala</div>
                <div className="hcgov">Govt. of Kerala<br/>Digital Health</div>
              </div>
              <div className="hcav">👤</div>
              <div className="hcname">Arun Kumar P.</div>
              <div className="hcid">KL24-847391</div>
              <div className="hcinfo">
                <div className="hcii"><label>DOB</label><span>14 Mar 1990</span></div>
                <div className="hcii"><label>District</label><span>Ernakulam</span></div>
                <div className="hcii"><label>Mobile</label><span>+91 98XXXX</span></div>
                <div className="hcii"><label>Status</label><span style={{color:"var(--teal)"}}>Active ✓</span></div>
              </div>
              <div className="hcfoot">
                <div style={{background:"#fff",borderRadius:9,padding:6}}><QRCode value="KL24847391" size={66}/></div>
                <div className="hcblood">O+</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="stats">
        <div className="stats-in">
          {[[t.s1,t.s1l],[t.s2,t.s2l],[t.s3,t.s3l],[t.s4,t.s4l]].map(([n,l],i) => (
            <div key={i}><div className="snum">{n}</div><div className="slbl">{l}</div></div>
          ))}
        </div>
      </section>
      <section className="feats">
        <div className="sh">
          <div className="stag">Features</div>
          <h2 className="stitle">Everything You Need,<br/>In One Place</h2>
          <p className="sdesc">A comprehensive digital health platform designed for the people of Kerala.</p>
        </div>
        <div className="fg">
          {[[t.f1t,t.f1d,"🔐"],[t.f2t,t.f2d,"📱"],[t.f3t,t.f3d,"🔲"],[t.f4t,t.f4d,"🌐"]].map(([ti,de,ic],i) => (
            <div className="fc" key={i}><div className="fci">{ic}</div><div className="fct">{ti}</div><div className="fcd">{de}</div></div>
          ))}
        </div>
      </section>
      <section style={{background:"#fff",padding:"90px 24px"}}>
        <div className="sh"><div className="stag">How It Works</div><h2 className="stitle">Simple. Fast. Secure.</h2></div>
        <div style={{maxWidth:960,margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:28}}>
          {[["01","Register","Sign up with mobile, verify OTP. Done in 2 minutes.","📋"],["02","Get Health ID","Receive your unique Kerala Health ID with QR code instantly.","🆔"],["03","Access Everywhere","Show your QR at any partner hospital for instant access.","✅"]].map(([s,ti,de,ic],i) => (
            <div key={i} style={{textAlign:"center",padding:20}}>
              <div style={{fontSize:44,marginBottom:14}}>{ic}</div>
              <div style={{fontSize:11,fontWeight:700,color:"var(--teal)",letterSpacing:2,marginBottom:10}}>STEP {s}</div>
              <h3 style={{fontSize:18,fontWeight:700,color:"var(--navy)",marginBottom:9}}>{ti}</h3>
              <p style={{fontSize:13,color:"var(--g600)",lineHeight:1.7}}>{de}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="ctas">
        <div className="ctabg"/>
        <div className="ctac">
          <h2 className="ctat">{t.ctat}</h2>
          <p className="ctasub">{t.ctas}</p>
          <div className="ctaac">
            <button className="bhp" onClick={() => setPage("reg")}>{t.reg} →</button>
            <button className="bhs" onClick={() => setPage("login")}>🔑 {t.login}</button>
          </div>
        </div>
      </section>
      <footer className="footer">
        <div className="fi">
          <div className="fgrid">
            <div className="fbrand">
              <h3>🏥 {t.site}</h3>
              <p>{t.mission}</p>
              <div className="fhl">📞 {t.helpline}</div>
            </div>
            <div className="fcol">
              <h4>Quick Links</h4>
              {[["home",t.home],["about",t.about],["contact",t.contact],["faq",t.faq]].map(([p,l]) => (
                <button key={p} className="flink" onClick={() => setPage(p)}>{l}</button>
              ))}
            </div>
            <div className="fcol">
              <h4>Services</h4>
              {["Health Records","QR Health ID","Hospital Finder","Appointments"].map(s => <span key={s} className="flink">{s}</span>)}
            </div>
            <div className="fcol">
              <h4>Legal</h4>
              <button className="flink" onClick={() => setPage("privacy")}>{t.privacy}</button>
              <span className="flink">Terms of Service</span>
              <span className="flink">Data Policy</span>
            </div>
          </div>
          <div className="fbot">
            <span>© 2025 Health Record Kerala. {t.ftag}.</span>
            <div style={{display:"flex",gap:16,fontSize:12}}><span>🔒 SSL Secured</span><span>🏛️ Govt. of Kerala</span></div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Register({ setPage, onUser, t }) {
  const [otpSent, setOtpSent] = useState(false);
  const [otpOk, setOtpOk] = useState(false);
  const [done, setDone] = useState(false);
  const [al, setAl] = useState(null);
  const [f, setF] = useState({name:"",mob:"",pass:"",email:"",dob:"",dist:"",blood:"",otp:"",terms:false});
  const sf = (k,v) => setF(p => ({...p,[k]:v}));
  const hid = f.name ? genID(f.name) : "KL25XXXXXX";

  const sendOTP = () => {
    if(f.mob.length < 10){setAl({t:"e",m:"Enter valid 10-digit mobile number."});return;}
    setOtpSent(true); setAl({t:"s",m:t.sotp2});
  };
  const verOTP = () => {
    if(f.otp.length < 4){setAl({t:"e",m:"Enter the OTP."});return;}
    setOtpOk(true); setAl({t:"s",m:"Mobile verified ✓"});
  };
  const submit = () => {
    if(!f.name||!f.mob||!f.pass||!f.dob||!f.dist||!f.blood){setAl({t:"e",m:t.ereq});return;}
    if(!f.terms){setAl({t:"e",m:"Please accept terms."});return;}
    if(!otpOk){setAl({t:"e",m:"Please verify your mobile."});return;}
    onUser({name:f.name,mob:f.mob,email:f.email,dob:f.dob,dist:f.dist,blood:f.blood,hid});
    setDone(true);
  };

  if(done) return (
    <div className="auth-pg">
      <div className="auth-card">
        <div className="auth-hdr" style={{textAlign:"center"}}>
          <div style={{fontSize:56,marginBottom:12}}>🎉</div>
          <h2>Registration Successful!</h2>
          <p>{t.sreg}</p>
        </div>
        <div className="auth-body" style={{textAlign:"center"}}>
          <div style={{background:"var(--g50)",borderRadius:14,padding:22,marginBottom:20}}>
            <div style={{fontSize:11,color:"var(--g400)",marginBottom:7,letterSpacing:1}}>YOUR HEALTH ID</div>
            <div style={{fontFamily:"monospace",fontSize:26,fontWeight:800,color:"var(--navy)",letterSpacing:4,marginBottom:14}}>{hid}</div>
            <div style={{display:"flex",justifyContent:"center"}}>
              <div style={{background:"#fff",borderRadius:11,padding:9,border:"1px solid var(--g200)"}}><QRCode value={hid} size={110}/></div>
            </div>
          </div>
          <p style={{color:"var(--g600)",fontSize:13,marginBottom:20}}>Save your Health ID and QR code for future use.</p>
          <button className="bfull" onClick={() => setPage("dashboard")}>Go to Dashboard →</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="auth-pg">
      <div className="auth-card">
        <div className="auth-hdr">
          <div className="auth-hdr-logo" onClick={() => setPage("home")}>
            <div className="auth-hdr-logo-ic">🏥</div>
            <span className="auth-hdr-logo-tx">{t.site}</span>
          </div>
          <h2>{t.reg}</h2>
          <p>Create your digital health profile</p>
        </div>
        <div className="auth-body">
          {al && <div className={`alert ${al.t==="s"?"al-s":"al-e"}`}>{al.m}</div>}
          <div className="fg2"><label className="fl">{t.fname} *</label><input className="fi2" value={f.name} onChange={e=>sf("name",e.target.value)} placeholder="John Mathew"/></div>
          <div className="fg2">
            <label className="fl">{t.fmob} *</label>
            <div className="orow">
              <input className="fi2" value={f.mob} onChange={e=>sf("mob",e.target.value)} placeholder="+91 XXXXX XXXXX" maxLength={10}/>
              <button className="botpb" onClick={sendOTP} disabled={otpSent}>{otpSent?"Sent ✓":t.sotp}</button>
            </div>
          </div>
          {otpSent && <div className="fg2">
            <label className="fl">{t.otplbl} *</label>
            <div className="orow">
              <input className="fi2" value={f.otp} onChange={e=>sf("otp",e.target.value)} placeholder="Enter OTP" maxLength={6}/>
              <button className="botpb" onClick={verOTP} disabled={otpOk}>{otpOk?"Verified ✓":t.votp}</button>
            </div>
          </div>}
          <div className="fg2"><label className="fl">{t.fpass} *</label><input className="fi2" type="password" value={f.pass} onChange={e=>sf("pass",e.target.value)} placeholder="Min 8 characters"/></div>
          <div className="fg2"><label className="fl">{t.femail}</label><input className="fi2" type="email" value={f.email} onChange={e=>sf("email",e.target.value)} placeholder="you@example.com"/></div>
          <div className="frow">
            <div className="fg2"><label className="fl">{t.fdob} *</label><input className="fi2" type="date" value={f.dob} onChange={e=>sf("dob",e.target.value)}/></div>
            <div className="fg2"><label className="fl">{t.fblood} *</label>
              <select className="fsel" value={f.blood} onChange={e=>sf("blood",e.target.value)}>
                <option value="">Select</option>{BLOOD_GROUPS.map(b=><option key={b}>{b}</option>)}
              </select>
            </div>
          </div>
          <div className="fg2"><label className="fl">{t.fdist} *</label>
            <select className="fsel" value={f.dist} onChange={e=>sf("dist",e.target.value)}>
              <option value="">Select District</option>{DISTRICTS.map(d=><option key={d}>{d}</option>)}
            </select>
          </div>
          <div className="fg2"><div className="cbrow"><input type="checkbox" id="trm" checked={f.terms} onChange={e=>sf("terms",e.target.checked)}/><label htmlFor="trm">{t.terms}</label></div></div>
          <button className="bfull" onClick={submit}>{t.rbtn}</button>
          <div className="authf">
            <div className="asw">{t.haveacc} <button onClick={() => setPage("login")}>{t.login}</button></div>
            <button className="fpl" onClick={() => setPage("home")}>← Back</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Login({ setPage, onUser, t }) {
  const [f, setF] = useState({mob:"",pass:""});
  const [al, setAl] = useState(null);
  const login = () => {
    if(!f.mob||!f.pass){setAl({t:"e",m:t.ereq});return;}
    onUser({name:"Arun Kumar P.",mob:f.mob,email:"arun@example.com",dob:"1990-03-14",dist:"Ernakulam",blood:"O+",hid:"KL24847391"});
    setAl({t:"s",m:t.slogin});
  };
  return (
    <div className="auth-pg">
      <div className="auth-card">
        <div className="auth-hdr">
          <div className="auth-hdr-logo" onClick={() => setPage("home")}>
            <div className="auth-hdr-logo-ic">🏥</div>
            <span className="auth-hdr-logo-tx">{t.site}</span>
          </div>
          <h2>{t.login}</h2>
          <p>Access your digital health records</p>
        </div>
        <div className="auth-body">
          {al && <div className={`alert ${al.t==="s"?"al-s":"al-e"}`}>{al.m}</div>}
          <div className="fg2"><label className="fl">Mobile / Email *</label><input className="fi2" value={f.mob} onChange={e=>setF(p=>({...p,mob:e.target.value}))} placeholder="+91 XXXXX XXXXX"/></div>
          <div className="fg2"><label className="fl">{t.fpass} *</label><input className="fi2" type="password" value={f.pass} onChange={e=>setF(p=>({...p,pass:e.target.value}))} placeholder="Your password"/></div>
          <button className="bfull" onClick={login}>{t.lbtn}</button>
          <div className="authf">
            <div className="asw">{t.noacc} <button onClick={() => setPage("reg")}>{t.reg}</button></div>
            <button className="fpl">{t.fp}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Dashboard({ user, setPage, onLogout, t }) {
  const [tab, setTab] = useState("overview");
  const [recs, setRecs] = useState(RECORDS);
  const [showAdd, setShowAdd] = useState(false);
  const [nr, setNr] = useState({title:"",type:"",date:"",hospital:"",notes:""});
  const [al, setAl] = useState(null);

  const addRec = () => {
    if(!nr.title||!nr.type||!nr.date){setAl({t:"e",m:t.ereq});return;}
    setRecs(r=>[...r,{id:Date.now(),...nr,icon:"📄",color:"#F5F7FA"}]);
    setShowAdd(false); setNr({title:"",type:"",date:"",hospital:"",notes:""});
    setAl({t:"s",m:"Record added!"});
  };

  const tabs=[["overview","🏠","Overview"],["records","📋",t.mh],["vitals","💓",t.vit],["appts","📅",t.appt],["docs","📁","Documents"],["emerg","🚨",t.ec],["profile","👤",t.ps]];

  return (
    <div className="dash">
      {showAdd && (
        <div className="modal-ov" onClick={e=>e.target===e.currentTarget&&setShowAdd(false)}>
          <div className="modal">
            <div className="mhdr"><h3>Add Medical Record</h3><button className="mclose" onClick={()=>setShowAdd(false)}>✕</button></div>
            <div className="mbody">
              {al&&<div className={`alert ${al.t==="s"?"al-s":"al-e"}`}>{al.m}</div>}
              <div className="fg2"><label className="fl">Title *</label><input className="fi2" value={nr.title} onChange={e=>setNr(r=>({...r,title:e.target.value}))} placeholder="e.g. Blood Test Report"/></div>
              <div className="frow">
                <div className="fg2"><label className="fl">Type *</label><select className="fsel" value={nr.type} onChange={e=>setNr(r=>({...r,type:e.target.value}))}><option value="">Select</option><option>Lab Report</option><option>Prescription</option><option>Radiology</option><option>Cardiology</option><option>Other</option></select></div>
                <div className="fg2"><label className="fl">Date *</label><input className="fi2" type="date" value={nr.date} onChange={e=>setNr(r=>({...r,date:e.target.value}))}/></div>
              </div>
              <div className="fg2"><label className="fl">Hospital</label><input className="fi2" value={nr.hospital} onChange={e=>setNr(r=>({...r,hospital:e.target.value}))} placeholder="Hospital name"/></div>
              <div className="fg2"><label className="fl">Notes</label><textarea className="fi2" rows={3} value={nr.notes} onChange={e=>setNr(r=>({...r,notes:e.target.value}))} placeholder="Additional notes..."/></div>
            </div>
            <div className="mfoot"><button className="bout" onClick={()=>setShowAdd(false)}>{t.cancel}</button><button className="bsave" onClick={addRec}>{t.save}</button></div>
          </div>
        </div>
      )}
      <div className="dlayout">
        <aside className="sidebar">
          <div className="sbu">
            <div className="sbav">{user?.name?.[0]||"U"}</div>
            <div><div className="sbn">{user?.name}</div><div className="sbid">{user?.hid}</div></div>
          </div>
          <div className="sbmenu">
            {tabs.map(([id,ic,lb])=>(
              <button key={id} className={`sbi${tab===id?" active":""}`} onClick={()=>setTab(id)}>{ic} {lb}</button>
            ))}
            <button className="sbi" onClick={onLogout} style={{color:"#FF6B6B",marginTop:6}}>🚪 {t.logout}</button>
          </div>
        </aside>
        <main className="dc">
          {al&&tab!=="records"&&<div className={`alert ${al.t==="s"?"al-s":"al-e"}`} style={{marginBottom:14}}>{al.m}</div>}

          {tab==="overview"&&<div className="fade">
            <div className="dg"><h1>{t.welcome}, {user?.name?.split(" ")[0]}! 👋</h1><p>Here's your health summary for today.</p></div>
            <div className="dtop">
              <div className="hidc">
                <div className="hidl">{t.hid}</div>
                <div className="hidn">{user?.hid}</div>
                <div className="hidname">{user?.name}</div>
                <div className="hidm">{user?.dist} • {user?.blood} • {user?.dob}</div>
                <div className="hidqr"><QRCode value={user?.hid||"KL"} size={72}/></div>
              </div>
              <div className="stc"><div className="stci" style={{background:"#EEF6FF"}}>📋</div><div className="stcv">{recs.length}</div><div className="stcl">Health Records</div></div>
              <div className="stc"><div className="stci" style={{background:"#FFF4EE"}}>📅</div><div className="stcv">2</div><div className="stcl">Appointments</div></div>
            </div>
            <div className="dsec">
              <div className="dsh"><h2>Recent Records</h2><button className="bsm" onClick={()=>setTab("records")}>{t.va}</button></div>
              <div className="rl">{recs.slice(0,3).map(r=>(
                <div className="ri" key={r.id}><div className="ric" style={{background:r.color}}>{r.icon}</div><div className="rii"><div className="rit">{r.title}</div><div className="rim">{r.hospital} • {r.date}</div></div><div className="ribadge">{r.type}</div></div>
              ))}</div>
            </div>
            <div className="dsec">
              <div className="dsh"><h2>Latest Vitals</h2><button className="bsm" onClick={()=>setTab("vitals")}>{t.va}</button></div>
              <div className="vg">
                {[["❤️","72","bpm","Heart Rate"],["🩸","120/80","mmHg","Blood Pressure"],["🌡️","98.6","°F","Temperature"],["⚖️","68","kg","Weight"]].map(([ic,v,u,l],i)=>(
                  <div className="vc" key={i}><div className="vci">{ic}</div><div className="vcv">{v}</div><div className="vcu">{u}</div><div className="vcl">{l}</div></div>
                ))}
              </div>
            </div>
          </div>}

          {tab==="records"&&<div className="fade">
            <div className="dsh" style={{marginBottom:20}}><h2 style={{fontSize:22,fontWeight:800,color:"var(--navy)"}}>{t.mh}</h2><button className="bsm" onClick={()=>setShowAdd(true)}>+ {t.addr}</button></div>
            {al&&<div className={`alert ${al.t==="s"?"al-s":"al-e"}`} style={{marginBottom:14}}>{al.m}</div>}
            <div style={{display:"flex",gap:9,marginBottom:18,flexWrap:"wrap"}}>
              <input className="fi2" placeholder={t.search} style={{maxWidth:280}}/>
              {["All","Lab Report","Prescription","Radiology"].map(f=><button key={f} className="bsm">{f}</button>)}
            </div>
            <div className="rl">{recs.map(r=>(
              <div className="ri" key={r.id}><div className="ric" style={{background:r.color}}>{r.icon}</div><div className="rii"><div className="rit">{r.title}</div><div className="rim">{r.hospital} • {r.date}</div></div><div className="ribadge">{r.type}</div><button className="bsm">View</button></div>
            ))}</div>
          </div>}

          {tab==="vitals"&&<div className="fade">
            <div className="dsh" style={{marginBottom:20}}><h2 style={{fontSize:22,fontWeight:800,color:"var(--navy)"}}>{t.vit} Tracker</h2><button className="bsm">+ Log Vitals</button></div>
            <div className="vg" style={{marginBottom:24}}>
              {[["❤️","72","bpm","Heart Rate","↑ Normal"],["🩸","120/80","mmHg","Blood Pressure","✓ Normal"],["🌡️","98.6","°F","Temperature","✓ Normal"],["⚖️","68","kg","Weight","↓ -0.5kg"],["📏","172","cm","Height","Stable"],["🩺","98","%","SpO2","✓ Normal"],["🍬","95","mg/dL","Blood Sugar","✓ Normal"],["🫀","22.97","BMI","BMI","✓ Normal"]].map(([ic,v,u,l,tr],i)=>(
                <div className="vc" key={i}><div className="vci">{ic}</div><div className="vcv">{v}</div><div className="vcu">{u}</div><div className="vcl">{l}</div><div style={{fontSize:10,color:"var(--teal)",marginTop:5,fontWeight:600}}>{tr}</div></div>
              ))}
            </div>
          </div>}

          {tab==="appts"&&<div className="fade">
            <div className="dsh" style={{marginBottom:20}}><h2 style={{fontSize:22,fontWeight:800,color:"var(--navy)"}}>{t.appt}</h2><button className="bsm">+ Book</button></div>
            <div className="rl">
              {[{dr:"Dr. Priya Nair",sp:"Cardiologist",h:"KIMS Hospital",d:"2025-01-15",ti:"10:30 AM"},{dr:"Dr. Rajesh Kumar",sp:"Endocrinologist",h:"Govt. Medical College",d:"2025-01-22",ti:"2:00 PM"}].map((a,i)=>(
                <div className="ri" key={i}><div className="ric" style={{background:"#EEF6FF"}}>👨‍⚕️</div><div className="rii"><div className="rit">{a.dr}</div><div className="rim">{a.sp} • {a.h}</div><div className="rim">{a.d} at {a.ti}</div></div><div className="ribadge">Upcoming</div><button className="bsm">Reschedule</button></div>
              ))}
            </div>
          </div>}

          {tab==="docs"&&<div className="fade">
            <div className="dsh" style={{marginBottom:20}}><h2 style={{fontSize:22,fontWeight:800,color:"var(--navy)"}}>Documents</h2></div>
            <div className="upar">
              <div style={{fontSize:38,marginBottom:10}}>☁️</div>
              <div style={{fontWeight:600,fontSize:14,color:"var(--navy)"}}>Upload Medical Documents</div>
              <div style={{fontSize:12,color:"var(--g400)",marginTop:5}}>PDF, JPG, PNG up to 10MB</div>
              <button className="bsm" style={{marginTop:14}}>{t.upl}</button>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginTop:18}}>
              {["Vaccination Card","Insurance Policy","Discharge Summary"].map((d,i)=>(
                <div key={i} style={{background:"#fff",border:"1px solid var(--g100)",borderRadius:9,padding:18,textAlign:"center",cursor:"pointer"}}>
                  <div style={{fontSize:28,marginBottom:9}}>📄</div>
                  <div style={{fontWeight:600,fontSize:13,color:"var(--navy)"}}>{d}</div>
                  <div style={{fontSize:11,color:"var(--g400)",marginTop:3}}>2024-10-{10+i}</div>
                </div>
              ))}
            </div>
          </div>}

          {tab==="emerg"&&<div className="fade">
            <div className="dsh" style={{marginBottom:20}}><h2 style={{fontSize:22,fontWeight:800,color:"var(--navy)"}}>{t.ec}</h2><button className="bsm">+ Add</button></div>
            <div className="rl">
              {[{n:"Meena Kumar",r:"Spouse",p:"+91 98765 43210"},{n:"Rajan Kumar",r:"Brother",p:"+91 91234 56789"}].map((c,i)=>(
                <div className="ri" key={i}><div className="ric" style={{background:"#FFF0F0"}}>👤</div><div className="rii"><div className="rit">{c.n}</div><div className="rim">{c.r} • {c.p}</div></div><button className="bsm">📞 Call</button><button className="bsm">{t.edit}</button></div>
              ))}
            </div>
            <div style={{marginTop:20,background:"#FFF0F0",border:"1px solid rgba(255,107,107,.2)",borderRadius:14,padding:18}}>
              <div style={{fontWeight:700,color:"#C0392B",marginBottom:10}}>🚨 Emergency Numbers</div>
              <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                {[["Ambulance","108"],["Police","100"],["Fire","101"],["DMER","0471-2551979"]].map(([l,n])=>(
                  <div key={l} style={{background:"#fff",borderRadius:9,padding:"9px 14px",fontSize:12,fontWeight:600,color:"var(--navy)"}}>
                    {l}: <span style={{color:"#FF6B6B"}}>{n}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>}

          {tab==="profile"&&<div className="fade">
            <div className="dsh" style={{marginBottom:20}}><h2 style={{fontSize:22,fontWeight:800,color:"var(--navy)"}}>{t.ps}</h2></div>
            <div style={{background:"#fff",border:"1px solid var(--g100)",borderRadius:14,padding:28}}>
              <div style={{display:"flex",alignItems:"center",gap:18,marginBottom:28,paddingBottom:28,borderBottom:"1px solid var(--g100)"}}>
                <div style={{width:72,height:72,borderRadius:"50%",background:"linear-gradient(135deg,var(--teal),#0097A7)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:28,color:"#fff",fontWeight:700}}>{user?.name?.[0]}</div>
                <div><div style={{fontWeight:800,fontSize:18,color:"var(--navy)"}}>{user?.name}</div><div style={{color:"var(--teal)",fontFamily:"monospace",fontWeight:600,fontSize:13}}>{user?.hid}</div></div>
              </div>
              <div className="frow">
                <div className="fg2"><label className="fl">Full Name</label><input className="fi2" defaultValue={user?.name}/></div>
                <div className="fg2"><label className="fl">Mobile</label><input className="fi2" defaultValue={user?.mob}/></div>
                <div className="fg2"><label className="fl">Email</label><input className="fi2" defaultValue={user?.email}/></div>
                <div className="fg2"><label className="fl">Date of Birth</label><input className="fi2" type="date" defaultValue={user?.dob}/></div>
                <div className="fg2"><label className="fl">District</label><input className="fi2" defaultValue={user?.dist}/></div>
                <div className="fg2"><label className="fl">Blood Group</label><input className="fi2" defaultValue={user?.blood}/></div>
              </div>
              <button className="bsave" style={{marginTop:8}}>{t.save} Changes</button>
            </div>
          </div>}
        </main>
      </div>
    </div>
  );
}

function About({ t }) {
  return (
    <div className="cpg">
      <div className="chero"><h1>About Us</h1><p>Building Kerala's digital health infrastructure for a healthier tomorrow.</p></div>
      <div className="cbody">
        <div className="csec"><h2>Our Mission</h2><p>Health Record Kerala is a flagship e-governance initiative by the Government of Kerala aimed at creating a centralized, secure, and accessible digital health record system for all 3.5 crore residents of the state.</p><p>We envision a Kerala where every citizen has instant access to their complete medical history, eliminating redundant tests, reducing healthcare costs, and enabling better-informed medical decisions.</p></div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:18,marginBottom:44}}>
          {[["Founded","2022","Kerala Govt. Initiative"],["Hospitals","500+","Partner Facilities"],["Citizens","35M+","Registered Users"]].map(([ti,v,de],i)=>(
            <div key={i} style={{background:"var(--navy)",borderRadius:14,padding:28,textAlign:"center",color:"#fff"}}>
              <div style={{fontSize:34,fontWeight:800,color:"var(--teal)"}}>{v}</div>
              <div style={{fontWeight:700,marginTop:7}}>{ti}</div>
              <div style={{fontSize:12,color:"rgba(255,255,255,.45)",marginTop:3}}>{de}</div>
            </div>
          ))}
        </div>
        <div className="csec"><h2>Technology & Security</h2><p>Our platform uses AES-256 encryption, multi-factor authentication, and ISO 27001 certified data centers within India. Fully compliant with India's Digital Personal Data Protection Act 2023.</p></div>
      </div>
    </div>
  );
}

function FAQ() {
  const [open, setOpen] = useState(null);
  const faqs = [
    ["What is Health Record Kerala?","Health Record Kerala is a Government of Kerala initiative providing every resident with a portable digital health ID and secure cloud-based medical record storage."],
    ["Is my health data secure?","Yes. All data uses AES-256 encryption, stored in ISO 27001 certified servers in India, protected under India's data protection laws."],
    ["How do I register?","Visit the registration page, fill in your details, verify your mobile with OTP, and your Health ID is generated instantly."],
    ["What documents can I upload?","Prescriptions, lab reports, X-rays, discharge summaries, vaccination records, insurance documents in PDF, JPG, or PNG format."],
    ["Can hospitals access my records?","Only partner hospitals you authorize via your QR code and explicit consent can access your records."],
    ["Is the service free?","Yes, completely free for all Kerala residents — funded by the Government of Kerala."],
    ["What if I forget my password?","Use 'Forgot Password' on the login page. An OTP will be sent to your registered mobile to reset your password."],
    ["Can I use this outside Kerala?","Yes, your Health ID and records are accessible from anywhere in India and worldwide with internet access."],
  ];
  return (
    <div className="cpg">
      <div className="chero"><h1>Frequently Asked Questions</h1><p>Everything you need to know about Health Record Kerala.</p></div>
      <div className="cbody">
        {faqs.map(([q,a],i)=>(
          <div className="faqitem" key={i}>
            <button className="faqq" onClick={()=>setOpen(open===i?null:i)}>{q} <span>{open===i?"▲":"▼"}</span></button>
            {open===i&&<div className="faqa">{a}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

function Contact({ t }) {
  const [al, setAl] = useState(null);
  return (
    <div className="cpg">
      <div className="chero"><h1>{t.contact}</h1><p>We're here to help. Reach out anytime.</p></div>
      <div className="cbody">
        <div className="cgrid">
          <div className="cinfo">
            <h2>Contact Information</h2>
            {[["📞","Toll-Free Helpline","1800-599-0019"],["📧","Email","support@healthrecord.kerala.gov.in"],["🏛️","Head Office","Technopark, Thiruvananthapuram, Kerala 695581"],["⏰","Working Hours","Mon–Sat: 9 AM – 6 PM"]].map(([ic,l,v],i)=>(
              <div className="cii" key={i}><div className="cic">{ic}</div><div className="cit"><h4>{l}</h4><p>{v}</p></div></div>
            ))}
          </div>
          <div className="cfc">
            <h2>Send a Message</h2>
            {al&&<div className={`alert ${al.t==="s"?"al-s":"al-e"}`}>{al.m}</div>}
            <div className="fg2"><label className="fl">Full Name</label><input className="fi2" placeholder="Your name"/></div>
            <div className="fg2"><label className="fl">Mobile/Email</label><input className="fi2" placeholder="+91 XXXXX XXXXX"/></div>
            <div className="fg2"><label className="fl">Subject</label><select className="fsel"><option>Registration Help</option><option>Technical Issue</option><option>Record Access</option><option>Other</option></select></div>
            <div className="fg2"><label className="fl">Message</label><textarea className="fi2" rows={4} placeholder="Describe your issue..."/></div>
            <button className="bfull" style={{marginTop:0}} onClick={()=>setAl({t:"s",m:"Message sent! We'll respond within 24 hours."})}>Send Message</button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default App;



