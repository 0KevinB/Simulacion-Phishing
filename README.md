# 🎓 Simulación de Phishing Educativa - Microsoft

> ⚠️ **IMPORTANTE**: Este proyecto es únicamente para fines educativos y de concientización sobre seguridad cibernética. NO debe ser utilizado para actividades maliciosas.

## 📋 Descripción

Este proyecto es una simulación educativa de un ataque de phishing que imita la página de inicio de sesión de Microsoft. Fue creado como parte de una tarea académica para demostrar cómo funcionan los ataques de phishing y concientizar sobre la importancia de la seguridad en línea.

## 🎯 Contenido del Proyecto

### 1. Página Web Clonada (`/app`)
- **Clon pixel a pixel** de la página de inicio de sesión de Microsoft
- Colores exactos: `#0067B8` (azul Microsoft), `#1B1B1B` (texto)
- Tipografía: Segoe UI (oficial de Microsoft)
- Diseño responsive
- Banner educativo visible indicando que es una simulación

### 2. Email de Phishing (`email-template.html`)
- Template HTML de email simulando una alerta de seguridad de Microsoft
- Utiliza logos y estilos oficiales de Microsoft
- Incluye técnicas comunes de ingeniería social:
  - Urgencia ("Acción requerida", "Expira en 24 horas")
  - Miedo ("Actividad sospechosa detectada")
  - Autoridad (Logo y nombre de Microsoft)
- Banner educativo visible

## 🚀 Cómo Usar

### Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

### Ver el Email

Abre el archivo `email-template.html` en tu navegador para ver el template del correo electrónico.

## 🔍 Técnicas de Phishing Demostradas

Este proyecto demuestra las siguientes técnicas comunes de phishing:

1. **Clonación de sitios web**: Copia exacta del diseño oficial de Microsoft
2. **Urgencia artificial**: "Debe verificar en 24 horas"
3. **Miedo**: "Actividad sospechosa detectada"
4. **Suplantación de identidad**: Uso de logos y branding oficial
5. **Enlaces engañosos**: URLs que parecen legítimas
6. **Ingeniería social**: Apelación a la autoridad y seguridad

## ⚠️ Señales de Alerta para Identificar Phishing

Al revisar este proyecto, los estudiantes pueden aprender a identificar:

- ✅ URLs sospechosas (localhost en lugar de microsoft.com)
- ✅ Errores sutiles en el diseño o texto
- ✅ Solicitudes urgentes de información personal
- ✅ Emails no solicitados pidiendo verificación
- ✅ Enlaces que no coinciden con el dominio oficial
- ✅ Certificados SSL ausentes o inválidos

## 🛡️ Cómo Protegerse del Phishing Real

1. **Verificar la URL**: Asegúrate de que sea el dominio oficial
2. **No hacer clic en enlaces sospechosos**: Escribe la URL directamente
3. **Verificar el remitente**: Comprueba la dirección de email completa
4. **Habilitar 2FA**: Usa autenticación de dos factores
5. **Mantener software actualizado**: Actualiza navegadores y antivirus
6. **Educación continua**: Mantente informado sobre nuevas técnicas

## 📚 Propósito Educativo

Este proyecto tiene como objetivo:

- Demostrar cómo funcionan los ataques de phishing
- Enseñar a identificar sitios web y emails fraudulentos
- Concientizar sobre la importancia de la seguridad cibernética
- Fomentar prácticas seguras en línea

## 🔒 Consideraciones Éticas

- Este código NO debe ser usado para actividades ilegales
- Es responsabilidad del usuario utilizar este conocimiento éticamente
- El phishing real es un delito grave con consecuencias legales
- Solo debe ser usado en entornos controlados con fines educativos

## 📁 Estructura del Proyecto

```
SimulacionPhishing/
├── app/
│   ├── page.tsx              # Página principal (clon de Microsoft login)
│   ├── page.module.css       # Estilos pixel-perfect
│   ├── layout.tsx            # Layout de Next.js
│   └── globals.css           # Estilos globales
├── email-template.html       # Template del email de phishing
├── package.json
├── next.config.ts
└── README.md
```

## 🛠️ Stack Tecnológico

- **Framework**: Next.js 15
- **Lenguaje**: TypeScript
- **Estilos**: CSS Modules
- **Sin backend**: Solo frontend (vista)

## 📖 Referencias

- [Microsoft Security](https://www.microsoft.com/es-es/security) - Recursos oficiales de seguridad
- [Anti-Phishing Working Group](https://apwg.org/) - Organización contra phishing
- [OWASP Phishing Guide](https://owasp.org/) - Guía de seguridad

## ⚖️ Licencia y Uso

Este proyecto es exclusivamente para fines educativos. El uso indebido de este código para actividades maliciosas es ilegal y está penado por la ley.

---

**Desarrollado como proyecto educativo - 2026**

**⚠️ RECORDATORIO: Este NO es un sitio web real de Microsoft. Es una simulación educativa.**
