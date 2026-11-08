@echo off
rem El atajo de a2.ps1: "a2 reconocer", "a2 probar"... Ver LEEME.md.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0a2.ps1" %*
