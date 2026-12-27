"""ByteFlow 1.0 desktop. Run main.py from PyCharm or start the portable Windows build."""
import base64
import ctypes
import json
import logging
from logging.handlers import RotatingFileHandler
import os
from pathlib import Path
import sys

BASE = Path(__file__).resolve().parent
if sys.platform == 'win32' and (BASE/'PySide6').is_dir():
    qt = BASE/'PySide6'
    os.environ.update(QT_PLUGIN_PATH=str(qt/'plugins'),
                      QT_QPA_PLATFORM_PLUGIN_PATH=str(qt/'plugins/platforms'),
                      QTWEBENGINEPROCESS_PATH=str(qt/'QtWebEngineProcess.exe'),
                      QTWEBENGINE_RESOURCES_PATH=str(qt/'resources'),
                      QTWEBENGINE_LOCALES_PATH=str(qt/'translations/qtwebengine_locales'))
    dll_dirs = [os.add_dll_directory(str(d)) for d in (BASE,qt,BASE/'shiboken6')]

from PySide6.QtCore import QFile, QIODevice, QObject, Qt, QUrl, Slot
from PySide6.QtGui import QIcon, QColor
from PySide6.QtWebChannel import QWebChannel
from PySide6.QtWebEngineCore import QWebEnginePage, QWebEngineProfile, QWebEngineSettings, QWebEngineUrlRequestInterceptor
from PySide6.QtWebEngineWidgets import QWebEngineView
from PySide6.QtWidgets import QApplication, QMessageBox
from core import storage
from core.service import Service

def page_html(demo=False):
    def read(name):
        return (BASE/name).read_text(encoding="utf-8")
    def asset(name):
        return base64.b64encode((BASE/'assets'/name).read_bytes()).decode()
    if demo:
        script = read('demo.js')
    else:
        f = QFile(':/qtwebchannel/qwebchannel.js')
        if not f.open(QIODevice.OpenModeFlag.ReadOnly):
            raise RuntimeError('A helyi felületi csatorna nem érhető el.')
        script = bytes(f.readAll()).decode() + '\n' + read('bridge.js')
    html = read('layout.html')
    for k,v in dict(icon=asset("mark.svg"),mark=read("assets/mark.svg"),regular=asset("400Regular.woff2"),
                    bold=asset("700Bold.woff2"),art=asset("hero.webp"),css=read("style.css"),
                    demo=str(demo).lower(),mock=script,js=read("app.js")).items():
        html = html.replace("%%"+k+"%%",v)
    return html

class Bridge(QObject):
    def __init__(self, service, parent):
        super().__init__(parent)
        self.service = service

    @Slot(str,result=str)
    def call(self, raw):
        try:
            if len(raw)>10000:
                raise ValueError('Túl nagy kérés.')
            return json.dumps({'value':self.service.command(json.loads(raw))},ensure_ascii=True)
        except ValueError as exc:
            return json.dumps({'error':str(exc)})
        except Exception:
            logging.exception("Hibás kérés")
            return json.dumps({'error':'A művelet nem végezhető el. Frissítsd az elemzést.'})

class LocalOnly(QWebEngineUrlRequestInterceptor):
    def interceptRequest(self, info):
        if info.requestUrl().scheme() not in ('data','about'):
            info.block(True)

class Page(QWebEnginePage):
    def acceptNavigationRequest(self, url, kind, is_main_frame):
        return is_main_frame and url.scheme() in ('data','about') and kind != QWebEnginePage.NavigationType.NavigationTypeLinkClicked

    def javaScriptConsoleMessage(self,level,message,line,source):
        if level == QWebEnginePage.JavaScriptConsoleMessageLevel.ErrorMessageLevel:
            logging.error("Felületi hiba a(z) %s. sorban: %s",line,message[:200])

class Window(QWebEngineView):
    def __init__(self, service):
        super().__init__()
        self.service = service
        self.setWindowTitle('ByteFlow')
        self.setWindowIcon(QIcon(str(BASE/'assets/mark.ico')))
        self.setContextMenuPolicy(Qt.ContextMenuPolicy.NoContextMenu)
        self.setAcceptDrops(False)
        self.private = QWebEngineProfile(QApplication.instance())
        self.guard = LocalOnly(self.private)
        self.private.setUrlRequestInterceptor(self.guard)
        self.private.downloadRequested.connect(lambda d:d.cancel())
        self.web = Page(self.private,self)
        self.setPage(self.web)
        self.web.setBackgroundColor(QColor('#0a0c12'))
        for attr in ('LocalContentCanAccessFileUrls','LocalContentCanAccessRemoteUrls',
                     'JavascriptCanOpenWindows','JavascriptCanAccessClipboard','LocalStorageEnabled',
                     'AllowRunningInsecureContent','NavigateOnDrop','WebGLEnabled'):
            if hasattr(QWebEngineSettings.WebAttribute,attr):
                self.settings().setAttribute(getattr(QWebEngineSettings.WebAttribute,attr),False)
        self.channel = QWebChannel(self.web)
        self.bridge = Bridge(service,self.channel)
        self.channel.registerObject('byteflow',self.bridge)
        self.web.setWebChannel(self.channel)
        screen = QApplication.primaryScreen().availableGeometry()
        self.setMinimumSize(550,460)
        self.resize(min(1260,int(screen.width()*.95)),min(850,int(screen.height()*.91)))
        self.move(screen.center()-self.rect().center())
        self.setHtml(page_html(),QUrl('about:blank'))

    def closeEvent(self, ev):
        if self.service.job and self.service.job.kind == 'clean':
            ev.ignore()
            return
        super().closeEvent(ev)

def main():
    app = QApplication([sys.argv[0]])
    app.setApplicationName('ByteFlow')
    if sys.platform != 'win32':
        print('ByteFlow 1.0 Windows 10 és 11 x64 rendszerekre készült.')
        return 0
    try:
        folder = storage.known_folder(28)/'ByteFlow'
        folder.mkdir(exist_ok=True)
        if not storage.plain_dir(folder):
            raise OSError('Nem érhető el a helyi adatmappa.')
        logging.basicConfig(level=logging.WARNING,handlers=[RotatingFileHandler(
            folder/'errors.log',maxBytes=200000,backupCount=1,encoding='utf-8')])
        service = Service(folder,storage.targets())
        win = Window(service)
        win.show()
        try:
            on = ctypes.c_int(1)
            ctypes.windll.dwmapi.DwmSetWindowAttribute(ctypes.c_void_p(int(win.winId())),20,ctypes.byref(on),4)
        except OSError:
            pass
        app.aboutToQuit.connect(win.web.deleteLater)
        result = app.exec()
        service.close()
        return result
    except Exception as exc:
        logging.exception("Indítási hiba")
        QMessageBox.critical(None,'ByteFlow',f'Nem sikerült elindítani a ByteFlow-t.\n{exc}')
        return 0

if __name__ == '__main__':
    sys.exit(main())

