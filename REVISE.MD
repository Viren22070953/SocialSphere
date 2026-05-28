Steps:

i)Go to Google Account Security

Turn ON:

ii)2-Step Verification
After enabling 2FA, open:

iii)Google App Passwords

Select:

App → Mail
Device → Other

iv)Give any name:

InstagramClone

Google generates a 16-character password like:

abcd efgh ijkl mnop

v)Use this in .env:
MAIL_USER=yourgmail@gmail.com
MAIL_PASS=abcdefghijklmnop

vi) create mail.services.js file inside services folder 

vii)require that file into auth.controller.js

------------------------------------------------------------------

**Jest & SuperTest**

i)npm install --save-dev jest supertest

ii)"scripts": {
  "dev": "nodemon server.js",
  "test": "jest"
} in package.json

iii)create tests folder inside src

iv)use npm.test to test the api's