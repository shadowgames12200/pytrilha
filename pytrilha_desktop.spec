# PyInstaller spec para gerar o aplicativo Windows sem console.
from PyInstaller.utils.hooks import collect_submodules

hiddenimports = collect_submodules('tkinter')

a = Analysis(
    ['programa/pytrilha_desktop.py'],
    pathex=[],
    binaries=[],
    datas=[],
    hiddenimports=hiddenimports,
    hookspath=[],
    hooksconfig={},
    runtime_hooks=[],
    excludes=[],
    noarchive=False,
)
pyz = PYZ(a.pure)
exe = EXE(
    pyz,
    a.scripts,
    a.binaries,
    a.datas,
    [],
    name='PyTrilhaDesktop',
    debug=False,
    bootloader_ignore_signals=False,
    strip=False,
    upx=True,
    console=False,
)
