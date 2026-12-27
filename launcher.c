/* Minimal GUI entry point. All application code is Python in runtime/main.py. */
#define UNICODE
#define _UNICODE
#include <windows.h>
#include <wchar.h>
typedef int (__cdecl *PythonMain)(int, wchar_t **);
static wchar_t exe[32768], root[32768], dll[32768], script[32768];
static int fail(const wchar_t *message) {
    MessageBoxW(NULL, message, L"ByteFlow 1.0", MB_ICONERROR | MB_OK);
    return 1;
}
int WINAPI WinMain(HINSTANCE current, HINSTANCE previous, LPSTR cmd, int show) {
    DWORD n = GetModuleFileNameW(NULL,exe,32768);
    if (!n || n>=32700) return fail(L"Túl hosszú elérési út.");
    wcscpy(root,exe);
    wchar_t *base = wcsrchr(root,L'\\');
    if (!base) return 1;
    wcscpy(base,L"\\runtime");
    wcscpy(dll,root); wcscat(dll,L"\\python313.dll");
    wcscpy(script,root); wcscat(script,L"\\main.py");
    if (!SetCurrentDirectoryW(root) || GetFileAttributesW(script)==INVALID_FILE_ATTRIBUTES)
        return fail(L"Csomagold ki a teljes ZIP fájlt. A runtime mappa maradjon a ByteFlow.exe mellett.");
    SetDefaultDllDirectories(LOAD_LIBRARY_SEARCH_DEFAULT_DIRS);
    AddDllDirectory(root);
    HMODULE py=LoadLibraryExW(dll,NULL,LOAD_LIBRARY_SEARCH_DLL_LOAD_DIR|LOAD_LIBRARY_SEARCH_DEFAULT_DIRS);
    if (!py) return fail(L"A beépített Python nem tölthető be. Csomagold ki a teljes ZIP fájlt.");
    PythonMain run=(PythonMain)GetProcAddress(py,"Py_Main");
    if (!run) return fail(L"Hiányos Python futtatókörnyezet.");
    wchar_t *argv[]={exe,L"-I",L"-B",script,NULL};
    int status=run(4,argv);
    if(status) return fail(L"A ByteFlow nem indult el vagy váratlanul leállt. Ellenőrizd a kicsomagolt mappát és a helyi ByteFlow naplót.");
    return 0;
}
