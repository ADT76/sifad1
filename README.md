# SIFAD - Salon International Femme Afrodescendante

Site web vitrine professionnel pour le SIFAD, événement culturel célébrant l'héritage, l'influence et l'élévation des femmes afrodescendantes.

## 🎨 Caractéristiques

- **Design moderne et élégant** avec une esthétique artistique et féminine
- **Palette de couleurs** : violet foncé, or, beige, blanc cassé, rose pastel
- **Typographies** : Playfair Display (serif) pour les titres, Poppins (sans-serif) pour le texte
- **Responsive design** adapté aux mobiles, tablettes et ordinateurs
- **Animations fluides** et effets visuels

## 📱 Sections

1. **Header** - Navigation fixe avec logo et menu
2. **Hero** - Section d'accueil avec titre, slogan et informations de l'événement
3. **À propos** - Présentation de la mission et des valeurs du SIFAD
4. **Exposants** - Informations pour devenir exposant
5. **Billetterie** - Types de billets et tarifs
6. **Partenaires** - Informations sur les partenariats
7. **Contact** - Formulaire de contact et informations
8. **Footer** - Liens et informations légales

## 🚀 Installation

1. **Téléchargez** tous les fichiers dans votre répertoire web
2. **Configurez** le fichier `contact.php` avec vos paramètres SMTP
3. **Assurez-vous** que PHP est activé sur votre serveur
4. **Testez** le formulaire de contact

## ⚙️ Configuration

### Contact Form (contact.php)

Modifiez les paramètres dans `contact.php` :

\`\`\`php
$config = [
    'smtp_host' => 'votre-serveur-smtp.com',
    'smtp_port' => 587,
    'smtp_username' => 'votre-email@domaine.com',
    'smtp_password' => 'votre-mot-de-passe',
    'from_email' => 'contact@sifad.fr',
    'to_email' => 'contact@sifad.fr'
];
\`\`\`

## 📁 Structure des fichiers

\`\`\`
sifad-website/
├── index.html              # Page principale
├── contact.php             # Script de traitement du formulaire
├── assets/
│   ├── css/
│   │   └── style.css       # Styles CSS
│   └── js/
│       └── main.js         # JavaScript
└── README.md               # Documentation
\`\`\`

## 🎯 Fonctionnalités

- **Navigation fluide** avec ancres
- **Formulaire de contact** fonctionnel avec validation
- **Animations au scroll** pour une expérience immersive
- **Design responsive** pour tous les appareils
- **Notifications** pour les actions utilisateur
- **Validation côté client et serveur**

## 🔧 Technologies utilisées

- **HTML5** - Structure sémantique
- **CSS3** - Styles et animations
- **JavaScript** - Interactivité
- **PHP** - Traitement du formulaire
- **Font Awesome** - Icônes
- **Google Fonts** - Typographies

## 📧 Fonctionnalités du formulaire

- Validation en temps réel
- Protection anti-spam
- Email de confirmation automatique
- Sauvegarde des messages dans un log
- Interface utilisateur intuitive

## 🎨 Personnalisation

### Couleurs

Les couleurs principales sont définies dans `:root` du fichier CSS :

\`\`\`css
:root {
  --purple-800: #6b46c1;
  --yellow-500: #eab308;
  --pink-400: #f472b6;
  /* ... autres couleurs */
}
\`\`\`

### Polices

Les polices sont chargées depuis Google Fonts :
- **Playfair Display** pour les titres
- **Poppins** pour le texte

## 📱 Responsive Design

Le site s'adapte automatiquement aux différentes tailles d'écran :
- **Desktop** : 1024px et plus
- **Tablet** : 768px à 1023px
- **Mobile** : 480px à 767px
- **Small Mobile** : moins de 480px

## 🚀 Déploiement

1. Uploadez tous les fichiers sur votre serveur web
2. Assurez-vous que PHP est activé
3. Configurez les permissions d'écriture pour les logs
4. Testez le formulaire de contact
5. Personnalisez les informations de contact

## 📞 Support

Pour toute question ou assistance :
- Email : contact@sifad.fr
- Téléphone : +33 1 23 45 67 89

## 📅 Événement

**SIFAD 2025**
- Date : 23 Août 2025
- Lieu : Paris, France
- Thème : Héritage, Influence et Élévation

---

© 2025 SIFAD. Tous droits réservés.
