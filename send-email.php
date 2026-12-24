    <?php
    // ==== CONFIGURATION ====
    $to = "dpksham92@gmail.com, hello@centryx.in, rahulatbenthon@gmail.com"; // your email where the form messages will go
    $subject_prefix = "New Enquiry For"; // email subject prefix

    // ==== DO NOT EDIT BELOW THIS LINE ====
    if ($_SERVER["REQUEST_METHOD"] == "POST") {

        // Collect form data safely
        $first_name = htmlspecialchars(trim($_POST['first_name'] ?? ''));
        $last_name = htmlspecialchars(trim($_POST['last_name'] ?? ''));
        $email = htmlspecialchars(trim($_POST['email'] ?? ''));
        $phone = htmlspecialchars(trim($_POST['phone'] ?? ''));
        $subject = htmlspecialchars(trim($_POST['subject'] ?? ''));
        $message = nl2br(htmlspecialchars(trim($_POST['message'] ?? '')));

        // Validate fields
        if (!$first_name || !$email || !$message) {
            echo "Please fill in all required fields.";
            exit;
        }

        // Build the HTML email body
        $body = '
        <html>
        <head>
            <style>
                body { 
                    font-family: "Segoe UI", Arial, sans-serif; 
                    background-color: #f7f9fb; 
                    color: #333; 
                    padding: 20px;
                }
                .container {
                    background: #ffffff;
                    border-radius: 10px;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.05);
                    padding: 20px;
                    max-width: 600px;
                    margin: auto;
                }
                h2 {
                    color: #0056b3;
                    margin-bottom: 20px;
                    font-size: 20px;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                }
                td, th {
                    padding:10px 16px;
                    vertical-align: top;
                    font-size:14px;
                }
                td.label {
                    font-weight: bold;
                    color: #222;
                    width: 150px;
                }
                td.value {
                    color: #555;
                }
                .footer {
                    margin-top: 25px;
                    font-size: 13px;
                    color: #888;
                    text-align: center;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <table  style="border:1px solid #000;">
                    <tr style="background:#f7f7f7;"><td class="label">Name:</td><td class="value">'. $first_name .' '. $last_name .'</td></tr>
                    <tr><td class="label">Email:</td><td class="value">'. $email .'</td></tr>
                    <tr style="background:#f7f7f7;"><td class="label">Phone:</td><td class="value">'. ($phone ?: 'N/A') .'</td></tr>
                    <tr><td class="label">Subject:</td><td class="value">'. ($subject ?: 'No subject') .'</td></tr>
                    <tr style="background:#f7f7f7;"><td class="label">Message:</td><td class="value">'. $message .'</td></tr>
                </table>
                <div class="footer">
                    <p>Sent on '. date("d M Y, h:i A") .'</p>
                </div>
            </div>
        </body>
        </html>';

        // Headers (HTML mail setup)
        $from_email = "noreply@centryx.in"; // better to use your domain email
        $headers = "From: Centryx Website <{$from_email}>\r\n";
        $headers .= "Reply-To: {$email}\r\n";
        $headers .= "MIME-Version: 1.0\r\n";
        $headers .= "Content-Type: text/html; charset=UTF-8\r\n";

        // Send mail
        if (mail($to, "$subject_prefix: $subject", $body, $headers, "-f{$from_email}")) {
            echo "✅ Thank you, $first_name! Your message has been sent successfully.";
        } else {
            echo "❌ Sorry, something went wrong. Please try again later.";
        }
    } else {
        echo "Access Denied.";
    }
    ?>
