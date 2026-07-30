@echo off
set "JAVA_HOME=C:\Program Files\Java\jdk-24"
set "PATH=C:\Program Files\Java\jdk-24\bin;%PATH%"
cd /d "%~dp0"
mvnw.cmd spring-boot:run
