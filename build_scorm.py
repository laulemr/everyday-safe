"""Package Everyday Safe as SCORM. Run `python3 build.py` first, then `python3 build_scorm.py`.
Writes dist/everyday-safe-scorm12.zip and dist/everyday-safe-scorm2004.zip.
The package holds the single-file app (standalone.html, as index.html) and the img folder.
In an LMS the app saves progress to the learner's record; see the "LMS" section of src/app5.js."""
import os,zipfile
from xml.sax.saxutils import escape
R=os.path.dirname(os.path.abspath(__file__))+'/'
TITLE='Everyday Safe'; ID='ualberta.esq.everyday-safe'
files=['index.html']+sorted('img/'+f for f in os.listdir(R+'img') if not f.startswith('.'))
FILES='\n'.join('      <file href="%s"/>'%escape(f) for f in files)
M12='''<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="%s" version="1.0"
  xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"
  xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">
  <metadata><schema>ADL SCORM</schema><schemaversion>1.2</schemaversion></metadata>
  <organizations default="org">
    <organization identifier="org">
      <title>%s</title>
      <item identifier="item1" identifierref="res1" isvisible="true">
        <title>%s</title>
        <adlcp:masteryscore>80</adlcp:masteryscore>
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="res1" type="webcontent" adlcp:scormtype="sco" href="index.html">
%s
    </resource>
  </resources>
</manifest>
'''%(ID,TITLE,TITLE,FILES)
M2004='''<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="%s" version="1.0"
  xmlns="http://www.imsglobal.org/xsd/imscp_v1p1"
  xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_v1p3"
  xmlns:adlseq="http://www.adlnet.org/xsd/adlseq_v1p3"
  xmlns:adlnav="http://www.adlnet.org/xsd/adlnav_v1p3"
  xmlns:imsss="http://www.imsglobal.org/xsd/imsss"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <metadata><schema>ADL SCORM</schema><schemaversion>2004 3rd Edition</schemaversion></metadata>
  <organizations default="org">
    <organization identifier="org">
      <title>%s</title>
      <item identifier="item1" identifierref="res1">
        <title>%s</title>
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="res1" type="webcontent" adlcp:scormType="sco" href="index.html">
%s
    </resource>
  </resources>
</manifest>
'''%(ID,TITLE,TITLE,FILES)
os.makedirs(R+'dist',exist_ok=True)
for name,man in (('scorm12',M12),('scorm2004',M2004)):
    out=R+'dist/everyday-safe-%s.zip'%name
    with zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED) as z:
        z.writestr('imsmanifest.xml',man)
        z.write(R+'standalone.html','index.html')
        for f in files[1:]: z.write(R+f,f,compress_type=zipfile.ZIP_STORED)
    print(out,os.path.getsize(out)//1024,'KB',len(files),'files')
