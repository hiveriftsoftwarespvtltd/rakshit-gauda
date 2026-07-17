import React from 'react';
import { FloatingWhatsApp } from 'react-floating-whatsapp';
import logo from '../assets/logo.jpeg'; 

const WhatsAppWidget = () => {
  return (
    <FloatingWhatsApp
      phoneNumber="+917302164148"
      accountName="Rakshit Gowda & Associates"
      allowEsc={true}
      allowClickAway={true}
      notification={true}
      notificationSound={true}
      avatar={logo}
      statusMessage="Typically replies within 1 hour"
      chatMessage="Hello there! How can we help you with your audit or taxation needs today?"
      placeholder="Type a message..."
      darkMode={false}
      style={{ zIndex: 999 }}
      buttonStyle={{ 
        right: '20px', 
        bottom: '20px',
        backgroundColor: '#25D366'
      }}
    />
  );
};

export default WhatsAppWidget;
