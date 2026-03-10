<?php
/**
 * Email Configuration for Contact Form
 * SMTP Configuration
 */
// No whitespace before PHP tag to prevent output
return [
    // Use SMTP method
    'method' => 'smtp',
    
    // SMTP Configuration
    'smtp' => [
        'host' => 'mail.fiddotechnology.com',
        'port' => 465,
        'encryption' => 'ssl', // SSL for port 465
        'username' => 'support@fiddotechnology.com',
        'password' => 'Fiddo@2026tech',
        'from_email' => 'support@fiddotechnology.com',
        'from_name' => 'FIDDO Technology Contact Form',
    ],
    
    // Recipient email (where contact form messages go)
    'to_email' => 'support@fiddotechnology.com',
    
    // Send confirmation email to user?
    'send_confirmation' => true,

    // When true, SMTP will send even when running on localhost (use with caution)
    'force_send_on_local' => false,

    // WHMCS API: create a support ticket for each contact form submission
    'whmcs_ticket' => [
        'url'        => 'https://fiddotechnology.com/billing',
        'identifier' => '1ftwOlyikIIyszYvXpJkwaUKovcYvE3f',
        'secret'     => 'luJ0lWtswvoVshIaQduxFWc4YaBqCDBJ',
        'deptid'     => 1,
        'clientid'   => 1,
    ],
];
