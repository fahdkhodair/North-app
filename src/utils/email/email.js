import nodemailer from 'nodemailer';
export const sendEmail = async (
    to,
    cc = "",
    bcc = "",
    subject = "",
    text = "",
    html = "",
    attachments = []
    ) => {
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        },
        tls: {
            rejectUnauthorized: false
        }
    });
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to,
        cc,
        bcc,
        subject,
        text,
        html,
        attachments
    };
    try {
        await transporter.sendMail(mailOptions);
        console.log('Email sent successfully');
    } catch (error) {       
         console.error('Error sending email:', error);
    }
}
