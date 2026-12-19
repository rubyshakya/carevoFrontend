<?php
include 'db.php';
session_start();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: ../webpage.html');
    exit;
}

$username = trim($_POST['username'] ?? '');
$password = $_POST['password'] ?? '';

if (!$username || !$password) {
    echo "<script>alert('Enter username and password'); window.location='../webpage.html';</script>";
    exit;
}

// Fetch user from DB
$stmt = $con->prepare("SELECT * FROM users WHERE username = ? OR email = ?");
$stmt->bind_param("ss", $username, $username);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 1) {
    $user = $result->fetch_assoc();
    if (password_verify($password, $user['password'])) {
        $_SESSION['user'] = $user['username'];
        header("Location: ../webpage.html"); // Redirect to main page
        exit;
    } else {
        echo "<script>alert('Incorrect password'); window.location='../webpage.html';</script>";
        exit;
    }
} else {
    echo "<script>alert('User not found'); window.location='../webpage.html';</script>";
    exit;
}
?>