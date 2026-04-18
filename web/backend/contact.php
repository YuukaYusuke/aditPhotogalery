<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
  $name = htmlspecialchars($_POST['name']);
  $email = htmlspecialchars($_POST['email']);
  $message = htmlspecialchars($_POST['message']);

  $to = "your_email@example.com"; // Ganti dengan email kamu
  $subject = "New Contact Form Message from $name";
  $body = "Name: $name\nEmail: $email\n\nMessage:\n$message";

  if (mail($to, $subject, $body)) {
    echo "Message sent successfully";
  } else {
    echo "Failed to send message";
  }
}
error_reporting(E_ALL);
ini_set('display_errors', 1);
?>
