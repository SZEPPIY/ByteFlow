"""Reproducible Windows x64 portable build from the official embeddable Python and PySide6 wheels."""
import sys
import os
import subprocess
import shutil
import zipfile
import urllib.request
from pathlib import Path
import pefile

SRC = Path(__file__).resolve().parent
os.chdir(SRC)
work = Path(os.environ.get('BYTEFLOW_WORK',SRC/'build')).resolve()
work.mkdir(exist_ok=True,parents=True)
out = work/'ByteFlow-1.0'
runtime = out/'runtime'
wheels = work/'wheels'
pyside = wheels/'PySide6'
py = work/'pywin.zip'
def download():
    if not py.exists():
        urllib.request.urlretrieve('https://www.python.org/ftp/python/3.13.12/python-3.13.12-embed-amd64.zip',py)
    if not (pyside/'Qt6WebEngineCore.dll').exists():
        subprocess.run([sys.executable,'-m','pip','download','--only-binary=:all:','--platform','win_amd64',
                        '--python-version','3.13','-d',str(work/'winlib'),'PySide6==6.10.2'],check=True)
        for whl in (work/'winlib').glob('*6.10.2*.whl'):
            with zipfile.ZipFile(whl) as z:
                z.extractall(wheels)
def deps(path):
    pe = pefile.PE(str(path),fast_load=True)
    pe.parse_data_directories(directories=[1,13])
    assert pe.FILE_HEADER.Machine==0x8664,path
    imports = {f.dll.decode().lower() for k in ('DIRECTORY_ENTRY_IMPORT','DIRECTORY_ENTRY_DELAY_IMPORT')
               for f in getattr(pe,k,[])}
    pe.close()
    return imports
def copy(src,dst):
    dst.parent.mkdir(exist_ok=True,parents=True)
    shutil.copyfile(src,dst)
def build():
    if out.exists():
        raise FileExistsError(f'Use a new build folder or move {out} first.')
    runtime.mkdir(parents=True)
    subprocess.run(['zig','cc','-target','x86_64-windows-gnu','-Os','-Wl,--subsystem,windows',
                    'launcher.c','app.rc','-o',str(out/'ByteFlow.exe')],check=True)
    with zipfile.ZipFile(py) as z:
        for name in z.namelist():
            if name not in ('python.exe','pythonw.exe','python.cat'):
                z.extract(name,runtime)
    for folder in ('assets','core','licenses','tests'):
        shutil.copytree(SRC/folder,runtime/folder,ignore=shutil.ignore_patterns('__pycache__','*.pyc'))
    for src in ('main.py','layout.html','app.js','style.css','bridge.js','demo.js','build.py',
                'launcher.c','byteflow.manifest','app.rc','requirements.txt','README.md'):
        copy(SRC/src,runtime/src)
    copy(SRC/'OLVASS_EL.txt',out/'OLVASS_EL.txt')
    copy(SRC/'OLVASS_EL.txt',runtime/'OLVASS_EL.txt')
    modules='Core Gui Widgets Network PrintSupport WebChannel WebEngineCore WebEngineWidgets Quick Qml QuickWidgets OpenGL OpenGLWidgets Positioning'.split()
    wanted = {pyside/f'Qt{n}.pyd' for n in modules}
    wanted.update(pyside/s for s in ['QtWebEngineProcess.exe','plugins/platforms/qwindows.dll',
                  'plugins/imageformats/qico.dll','plugins/imageformats/qwebp.dll','plugins/imageformats/qsvg.dll',
                  'opengl32sw.dll','translations/qtwebengine_locales/en-US.pak','translations/qtwebengine_locales/hu.pak'])
    wanted.update(p for p in (pyside/'resources').iterdir() if '.debug.' not in p.name)
    for folder in (pyside,wheels/'shiboken6'):
        for pattern in ('*.py','*abi3.dll','*140*.dll','Shiboken.pyd'):
            wanted.update(folder.glob(pattern))
    dlls={p.name.lower():p for p in pyside.glob('*.dll')}
    seen=set()
    while wanted:
        src=wanted.pop()
        if src in seen:
            continue
        seen.add(src)
        copy(src,runtime/src.relative_to(wheels))
        if src.suffix.lower() in ('.pyd','.exe','.dll'):
            wanted.update(dlls[dep] for dep in deps(src) if dep in dlls)
    # Explicit local paths also work if the parent folder is renamed.
    (out/'qt.conf').write_text('[Paths]\nPrefix=runtime/PySide6\nPlugins=plugins\nTranslations=translations\nLibraryExecutables=.\n',encoding='utf-8')
    for folder in wheels.glob('*.dist-info'):
        copy(folder/'METADATA',runtime/'licenses'/(folder.name+'.txt'))
    pe = pefile.PE(str(out/'ByteFlow.exe'))
    assert pe.OPTIONAL_HEADER.Subsystem==2
    assert {3,14,16,24} <= {x.id for x in pe.DIRECTORY_ENTRY_RESOURCE.entries}
    pe.close()
    archive()
def archive():
    with zipfile.ZipFile(work/'ByteFlow-1.0-Windows-x64.zip','w',zipfile.ZIP_DEFLATED,compresslevel=6) as z:
        for p in sorted(out.rglob('*')):
            if p.is_file() and p.suffix not in ('.pyc','.pdb'):
                z.write(p,p.relative_to(work))
if __name__=='__main__':
    download()
    build()
