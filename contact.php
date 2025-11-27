<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Configuration
$config = [
    'smtp_host' => 'localhost', // Remplacez par votre serveur SMTP
    'smtp_port' => 587,
    'smtp_username' => 'contact@sifad.fr', // Remplacez par votre email
    'smtp_password' => 'your_password', // Remplacez par votre mot de passe
    'from_email' => 'contact@sifad.fr',
    'from_name' => 'SIFAD Contact',
    'to_email' => 'contact@sifad.fr', // Email de destination
    'to_name' => 'Équipe SIFAD'
];

// Fonction de validation
function validateInput($data) {
    return htmlspecialchars(strip_tags(trim($data)));
}

function validateEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL);
}

// Vérifier la méthode de requête
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Méthode non autorisée']);
    exit;
}

try {
    // Récupérer et valider les données
    $prenom = validateInput($_POST['prenom'] ?? '');
    $nom = validateInput($_POST['nom'] ?? '');
    $email = validateInput($_POST['email'] ?? '');
    $sujet = validateInput($_POST['sujet'] ?? '');
    $message = validateInput($_POST['message'] ?? '');

    // Validation des champs obligatoires
    if (empty($prenom) || empty($nom) || empty($email) || empty($message)) {
        throw new Exception('Tous les champs obligatoires doivent être remplis.');
    }

    // Validation de l'email
    if (!validateEmail($email)) {
        throw new Exception('Adresse email invalide.');
    }

    // Validation de la longueur du message
    if (strlen($message) < 10) {
        throw new Exception('Le message doit contenir au moins 10 caractères.');
    }

    if (strlen($message) > 2000) {
        throw new Exception('Le message ne peut pas dépasser 2000 caractères.');
    }

    // Protection anti-spam basique
    if (preg_match('/(http|www|\.com|\.net|\.org)/i', $message)) {
        throw new Exception('Les liens ne sont pas autorisés dans le message.');
    }

    // Préparer le contenu de l'email
    $sujet_email = !empty($sujet) ? "SIFAD Contact: " . $sujet : "SIFAD Contact: Nouveau message";
    
    $contenu_html = "
    <!DOCTYPE html>
    <html lang='fr'>
    <head>
        <meta charset='UTF-8'>
        <meta name='viewport' content='width=device-width, initial-scale=1.0'>
        <title>Nouveau message de contact - SIFAD</title>
        <style>
            body {
                font-family: 'Poppins', Arial, sans-serif;
                line-height: 1.6;
                color: #374151;
                background-color: #f9fafb;
                margin: 0;
                padding: 20px;
            }
            .container {
                max-width: 600px;
                margin: 0 auto;
                background-color: #ffffff;
                border-radius: 10px;
                overflow: hidden;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
            }
            .header {
                background: linear-gradient(135deg, #6b46c1, #db2777);
                color: white;
                padding: 30px;
                text-align: center;
            }
            .header h1 {
                margin: 0;
                font-family: 'Playfair Display', serif;
                font-size: 28px;
                font-weight: 700;
            }
            .content {
                padding: 30px;
            }
            .field {
                margin-bottom: 20px;
                padding: 15px;
                background-color: #f3f4f6;
                border-radius: 8px;
                border-left: 4px solid #6b46c1;
            }
            .field-label {
                font-weight: 600;
                color: #6b46c1;
                margin-bottom: 5px;
                font-size: 14px;
                text-transform: uppercase;
                letter-spacing: 0.5px;
            }
            .field-value {
                color: #374151;
                font-size: 16px;
            }
            .message-content {
                background-color: #faf5ff;
                padding: 20px;
                border-radius: 8px;
                border: 1px solid #e5e7eb;
                white-space: pre-wrap;
                word-wrap: break-word;
            }
            .footer {
                background-color: #6b46c1;
                color: white;
                padding: 20px;
                text-align: center;
                font-size: 14px;
            }
            .timestamp {
                color: #6b7280;
                font-size: 12px;
                text-align: right;
                margin-top: 20px;
                font-style: italic;
            }
        </style>
    </head>
    <body>
        <div class='container'>
            <div class='header'>
                <h1>SIFAD</h1>
                <p>Nouveau message de contact</p>
            </div>
            
            <div class='content'>
                <div class='field'>
                    <div class='field-label'>Prénom</div>
                    <div class='field-value'>" . htmlspecialchars($prenom) . "</div>
                </div>
                
                <div class='field'>
                    <div class='field-label'>Nom</div>
                    <div class='field-value'>" . htmlspecialchars($nom) . "</div>
                </div>
                
                <div class='field'>
                    <div class='field-label'>Email</div>
                    <div class='field-value'>" . htmlspecialchars($email) . "</div>
                </div>";

    if (!empty($sujet)) {
        $contenu_html .= "
                <div class='field'>
                    <div class='field-label'>Sujet</div>
                    <div class='field-value'>" . htmlspecialchars($sujet) . "</div>
                </div>";
    }

    $contenu_html .= "
                <div class='field'>
                    <div class='field-label'>Message</div>
                    <div class='message-content'>" . nl2br(htmlspecialchars($message)) . "</div>
                </div>
                
                <div class='timestamp'>
                    Reçu le " . date('d/m/Y à H:i:s') . "
                </div>
            </div>
            
            <div class='footer'>
                <p>SIFAD - Salon International Femme Afrodescendante</p>
                <p>23 Août 2025 - Paris, France</p>
            </div>
        </div>
    </body>
    </html>";

    // Version texte de l'email
    $contenu_texte = "
SIFAD - Nouveau message de contact

Prénom: $prenom
Nom: $nom
Email: $email" . (!empty($sujet) ? "\nSujet: $sujet" : "") . "

Message:
$message

---
Reçu le " . date('d/m/Y à H:i:s') . "
SIFAD - Salon International Femme Afrodescendante
23 Août 2025 - Paris, France
    ";

    // Headers pour l'email
    $headers = [
        'MIME-Version: 1.0',
        'Content-Type: text/html; charset=UTF-8',
        'From: ' . $config['from_name'] . ' <' . $config['from_email'] . '>',
        'Reply-To: ' . $prenom . ' ' . $nom . ' <' . $email . '>',
        'X-Mailer: PHP/' . phpversion(),
        'X-Priority: 3',
        'Return-Path: ' . $config['from_email']
    ];

    // Envoyer l'email
    $mail_sent = mail(
        $config['to_email'],
        $sujet_email,
        $contenu_html,
        implode("\r\n", $headers)
    );

    if (!$mail_sent) {
        throw new Exception('Erreur lors de l\'envoi de l\'email.');
    }

    // Email de confirmation automatique à l'expéditeur
    $sujet_confirmation = "SIFAD - Confirmation de réception de votre message";
    
    $contenu_confirmation = "
    <!DOCTYPE html>
    <html lang='fr'>
    <head>
        <meta charset='UTF-8'>
        <meta name='viewport' content='width=device-width, initial-scale=1.0'>
        <title>Confirmation - SIFAD</title>
        <style>
            body {
                font-family: 'Poppins', Arial, sans-serif;
                line-height: 1.6;
                color: #374151;
                background-color: #f9fafb;
                margin: 0;
                padding: 20px;
            }
            .container {
                max-width: 600px;
                margin: 0 auto;
                background-color: #ffffff;
                border-radius: 10px;
                overflow: hidden;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
            }
            .header {
                background: linear-gradient(135deg, #6b46c1, #db2777);
                color: white;
                padding: 30px;
                text-align: center;
            }
            .header h1 {
                margin: 0;
                font-family: 'Playfair Display', serif;
                font-size: 28px;
                font-weight: 700;
            }
            .content {
                padding: 30px;
            }
            .message {
                background-color: #f0fdf4;
                border: 1px solid #bbf7d0;
                border-radius: 8px;
                padding: 20px;
                margin: 20px 0;
            }
            .footer {
                background-color: #6b46c1;
                color: white;
                padding: 20px;
                text-align: center;
                font-size: 14px;
            }
            .contact-info {
                background-color: #faf5ff;
                padding: 20px;
                border-radius: 8px;
                margin: 20px 0;
            }
        </style>
    </head>
    <body>
        <div class='container'>
            <div class='header'>
                <h1>SIFAD</h1>
                <p>Merci pour votre message !</p>
            </div>
            
            <div class='content'>
                <p>Bonjour <strong>" . htmlspecialchars($prenom . ' ' . $nom) . "</strong>,</p>
                
                <div class='message'>
                    <p><strong>✓ Votre message a bien été reçu !</strong></p>
                    <p>Nous vous remercions de votre intérêt pour le SIFAD - Salon International Femme Afrodescendante.</p>
                </div>
                
                <p>Notre équipe prendra connaissance de votre demande et vous répondra dans les plus brefs délais, généralement sous 48 heures ouvrées.</p>
                
                <div class='contact-info'>
                    <h3>Informations de contact :</h3>
                    <p><strong>Email :</strong> contact@sifad.fr</p>
                    <p><strong>Téléphone :</strong> +33 1 23 45 67 89</p>
                    <p><strong>Événement :</strong> 23 Août 2025 - Paris, France</p>
                </div>
                
                <p>En attendant, n'hésitez pas à suivre nos actualités sur nos réseaux sociaux pour rester informé(e) des dernières nouvelles du salon.</p>
                
                <p>Cordialement,<br>
                <strong>L'équipe SIFAD</strong></p>
            </div>
            
            <div class='footer'>
                <p>SIFAD - Salon International Femme Afrodescendante</p>
                <p>Héritage, Influence et Élévation</p>
                <p>23 Août 2025 - Paris, France</p>
            </div>
        </div>
    </body>
    </html>";

    $headers_confirmation = [
        'MIME-Version: 1.0',
        'Content-Type: text/html; charset=UTF-8',
        'From: ' . $config['from_name'] . ' <' . $config['from_email'] . '>',
        'X-Mailer: PHP/' . phpversion()
    ];

    // Envoyer l'email de confirmation
    mail(
        $email,
        $sujet_confirmation,
        $contenu_confirmation,
        implode("\r\n", $headers_confirmation)
    );

    // Enregistrer dans un fichier log (optionnel)
    $log_entry = date('Y-m-d H:i:s') . " - Contact form submission from: $prenom $nom ($email)\n";
    file_put_contents('contact_log.txt', $log_entry, FILE_APPEND | LOCK_EX);

    // Réponse de succès
    echo json_encode([
        'success' => true,
        'message' => 'Message envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.'
    ]);

} catch (Exception $e) {
    // Enregistrer l'erreur dans un log
    $error_log = date('Y-m-d H:i:s') . " - Error: " . $e->getMessage() . "\n";
    file_put_contents('error_log.txt', $error_log, FILE_APPEND | LOCK_EX);

    // Réponse d'erreur
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]);
}
?>
