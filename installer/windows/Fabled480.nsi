; Fabled480 Windows installer (NSIS 3)
; Copyright (C) 2026 chmaha, GPL-3.0-or-later

Unicode true
!include "MUI2.nsh"
!include "x64.nsh"

!ifndef VERSION
  !define VERSION "1.0.1"
!endif
!ifndef STAGE
  !error "STAGE must point at the staged files"
!endif
!ifndef OUTFILE
  !define OUTFILE "Fabled480-${VERSION}-windows-x64.exe"
!endif

Name "Fabled480 ${VERSION}"
OutFile "${OUTFILE}"
InstallDir "$COMMONFILES64\VST3"
RequestExecutionLevel admin
SetCompressor /SOLID lzma
ShowInstDetails show
BrandingText "Fabled480 ${VERSION}"

!define UNINST_KEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\Fabled480"
!define DATA_DIR "$COMMONPROGRAMDATA\Fabled480"

!define MUI_ABORTWARNING
!insertmacro MUI_PAGE_LICENSE "${STAGE}\LICENSE.txt"
!insertmacro MUI_PAGE_COMPONENTS
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "English"

Function .onInit
  ${IfNot} ${RunningX64}
    MessageBox MB_ICONSTOP "Fabled480 needs 64-bit Windows."
    Abort
  ${EndIf}
  SetRegView 64
FunctionEnd

Function un.onInit
  SetRegView 64
FunctionEnd

Section "VST3 plug-in" SecVST3
  SetOutPath "$COMMONFILES64\VST3"
  File /r "${STAGE}\Fabled480.vst3"
SectionEnd

Section "CLAP plug-in" SecCLAP
  SetOutPath "$COMMONFILES64\CLAP"
  File "${STAGE}\Fabled480.clap"
SectionEnd

Section "-Documents" SecData
  SetShellVarContext all
  SetOutPath "${DATA_DIR}"
  File "${STAGE}\LICENSE.txt"
  File "${STAGE}\THIRD_PARTY_NOTICES.md"
  File /nonfatal "${STAGE}\Fabled480 Manual.pdf"
  File "${STAGE}\Vapor480.irdata"
  WriteUninstaller "${DATA_DIR}\Uninstall Fabled480.exe"
  WriteRegStr HKLM "${UNINST_KEY}" "DisplayName" "Fabled480"
  WriteRegStr HKLM "${UNINST_KEY}" "DisplayVersion" "${VERSION}"
  WriteRegStr HKLM "${UNINST_KEY}" "Publisher" "chmaha"
  WriteRegStr HKLM "${UNINST_KEY}" "URLInfoAbout" "https://chmaha.github.io/fabled480/"
  WriteRegStr HKLM "${UNINST_KEY}" "UninstallString" '"${DATA_DIR}\Uninstall Fabled480.exe"'
  WriteRegDWORD HKLM "${UNINST_KEY}" "NoModify" 1
  WriteRegDWORD HKLM "${UNINST_KEY}" "NoRepair" 1
SectionEnd

!insertmacro MUI_FUNCTION_DESCRIPTION_BEGIN
  !insertmacro MUI_DESCRIPTION_TEXT ${SecVST3} "Fabled480.vst3 in Common Files\VST3"
  !insertmacro MUI_DESCRIPTION_TEXT ${SecCLAP} "Fabled480.clap in Common Files\CLAP"
!insertmacro MUI_FUNCTION_DESCRIPTION_END

Section "Uninstall"
  SetShellVarContext all
  RMDir /r "$COMMONFILES64\VST3\Fabled480.vst3"
  Delete "$COMMONFILES64\CLAP\Fabled480.clap"
  Delete "${DATA_DIR}\LICENSE.txt"
  Delete "${DATA_DIR}\THIRD_PARTY_NOTICES.md"
  Delete "${DATA_DIR}\Fabled480 Manual.pdf"
  Delete "${DATA_DIR}\Vapor480.irdata"
  Delete "${DATA_DIR}\Uninstall Fabled480.exe"
  RMDir "${DATA_DIR}"
  DeleteRegKey HKLM "${UNINST_KEY}"
SectionEnd
