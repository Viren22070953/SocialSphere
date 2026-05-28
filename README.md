** How to implement forgot password and reset passwrod **

Step 1:User enter email ->forgotPassword() function is called 
                        |
                        |                        
            Inside forgotPassword() Function
• Check if user exists in database
• Generate random reset token
• Save token + expiry time to user record
• Send email with reset link (includes token)
• Return success message
                        |
                        |
            Email Sent to User
Email contains: http://localhost:3000/reset-password/{token}
Token is unique + expires in 10 minutes


Step 2:User Click reset link from email
Frontend loads reset page with token from URL
Example URL: /reset-password?token=abc123
                          |
                          |
              Inside resetPassword() Function
• Extract token from URL params
• Query database: find user with matching token
• Check if token is NOT expired (expires_at > now)
• Hash the new password
• Update user password in database
• Clear token fields (set to undefined)
                          |
                          |
                      Success!
Password reset complete, token invalidated, user can now login

-----------------------------------------------------------

FUNCTION 1: forgotPassword()

i)const resetToken = crypto.randomBytes(32).toString("hex");

What happens:

Generate a random 32-byte string
.toString("hex") converts it to hexadecimal (0-9, a-f)
Example output: a1b2c3d4e5f6... (64 characters long)
This token is UNIQUE and temporary
Later sent to user in email

ii)user.resetPasswordToken = resetToken;
    user.resetPasswordExpires = Date.now() + 10 * 60 * 1000;
-->What happens:

Attach the token to the user object
Calculate expiry time: current time + 10 minutes
Calculation: 10 * 60 * 1000 = 10 minutes in milliseconds
Example: if now is 1000ms, expiry becomes 1000 + 600000 = 601000ms

iii)await user.save();
-->Data in MongoDB:
javascript{
  _id: ObjectId("507f1f77bcf86cd799439011"),
  email: "john@example.com",
  password: "$2b$10$...",
  resetPasswordToken: "a1b2c3d4e5f6...",
  resetPasswordExpires: ISODate("2023-01-02T10:00:00Z")
}

iv)const resetLink = `http://localhost:3000/reset-password/${resetToken}`;

-->What happens:

Create the full reset link using template string (backticks)
Insert the resetToken into the URL
Example: http://localhost:5000/reset-password/a1b2c3d4e5f6...
This link will be sent in the email

v)await sendMail(
      user.email,
      "Password Reset Request",
      `Reset your password using this link: ${resetLink}`,
      `<h3>Password Reset</h3>
       <p>Click below to reset your password</p>
       <a href="${resetLink}">${resetLink}</a>`
    );

-->What happens:

Call sendMail() function with 4 parameters:

user.email → recipient email address
"Password Reset Request" → email subject
Text version of email (plain text fallback)
HTML version of email (formatted email)


await waits for email to be sent
User receives email with the reset link

------------------------------------------------------------------
FUNCTION 2: resetPassword()

i)const {token}=req.params; //params me apn vo data lete hai jo dynamic hota hai during sending the request
  const {password}=req.body;


ii) user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;

-->What happens:

Delete/clear the token from user object
Set both to undefined
This prevents the token from being reused

Why important:

Token is one-time use only
After successful reset, token must be invalid
If you don't clear it, user could reset password multiple times with same token

------------------------------------------------------------------

Important Concepts
1. Token is the Bridge

Generated in forgotPassword()
Sent to user via email
Validated in resetPassword()
Serves as proof that user owns the email

2. Time-Limited Token
javascript// forgotPassword() sets expiry:
user.resetPasswordExpires = Date.now() + 10 * 60 * 1000; // 10 min

// resetPassword() checks expiry:
resetPasswordExpires: { $gt: Date.now() } // Must be in future

Token only valid for 10 minutes
After 10 minutes, token becomes invalid
User must request new reset link

3. One-Time Use
javascript// After successful reset:
user.resetPasswordToken = undefined;
user.resetPasswordExpires = undefined;

Token is cleared from database
Token cannot be used again
User must request new reset if needed

------------------------------------------------------------------

😶‍🌫️🪦Crypto Module
What it does: Generates random tokens and hashes passwords
Key Points:

✓ Built into Node.js (no npm install)
✓ Generate unique random tokens
✓ Hash passwords securely
✓ Very fast
Used in password reset to generate the random token


😶‍🌫️🪦Nodemailer Module
What it does: Sends emails via SMTP services like Gmail

Key Points:

✗ Third-party module (needs npm install nodemailer)
✓ Send emails from your app
✓ Support for HTML emails
✓ Works with Gmail, Outlook, custom SMTP
✗ Slower than crypto (network involved)
Used in password reset to send the email with reset token