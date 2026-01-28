'use client';

import { useState } from 'react';

export default function Home() {
    const [step, setStep] = useState<'email' | 'password'>('email');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleEmailSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setStep('password');
        }
    };

    const handlePasswordSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert(`Esta es una simulación educativa.\nEmail: ${email}\nContraseña: ${password}`);
    };

    const handleBack = () => {
        setStep('email');
        setPassword('');
    };

    return (
        <div style={{ display: 'block', height: '100%' }}>
            {/* External Microsoft CSS */}
            <link
                rel="stylesheet"
                href="https://aadcdn.msftauth.net/ests/2.1/content/cdnbundles/converged.v2.login.min_kptqschdvwnh6yq41ngsjw2.css"
            />

            {/* Educational Banner */}
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                background: '#ff4444',
                color: 'white',
                padding: '8px',
                textAlign: 'center',
                fontWeight: 600,
                fontSize: '13px',
                zIndex: 10000,
                boxShadow: '0 2px 6px rgba(0,0,0,0.3)'
            }}>
                ⚠️ SIMULACIÓN EDUCATIVA - NO ES UN SITIO REAL DE MICROSOFT
            </div>

            {/* Background Image */}
            <div id="lightboxTemplateContainer" className="provide-min-height">
                <div id="lightboxBackgroundContainer" className="provide-min-height">
                    <div className="background-image-holder" role="presentation">
                        <div
                            id="backgroundImage"
                            role="img"
                            className="background-image ext-background-image"
                            aria-label="Imagen de fondo de la organización"
                            style={{ backgroundImage: 'url("https://aadcdn.msftauth.net/shared/1.0/content/images/backgrounds/4_eae2dd7eb3a55636dc2d74f4fa4c386e.svg")' }}
                        ></div>
                    </div>
                </div>

                <div className="outer">
                    <div className="template-section main-section">
                        <div className="middle ext-middle">
                            <div className="full-height">
                                <div className="flex-column">
                                    <div className="win-scroll">
                                        <div id="lightbox" className="sign-in-box ext-sign-in-box has-popup">

                                            {/* Lightbox Cover */}
                                            <div className="lightbox-cover"></div>

                                            {/* Logo */}
                                            <div>
                                                <img
                                                    className="logo"
                                                    role="img"
                                                    src="https://aadcdn.msftauth.net/shared/1.0/content/images/microsoft_logo_564db913a7fa0ca42727161c6d031bef.svg"
                                                    alt="Microsoft"
                                                />
                                            </div>

                                            <div role="main">
                                                <div className="pagination-view animate slide-in-next">

                                                    {step === 'email' ? (
                                                        <div data-viewid="1">
                                                            <div className="row title ext-title" id="loginHeader">
                                                                <div role="heading" aria-level={1}>Iniciar sesión</div>
                                                            </div>

                                                            <form onSubmit={handleEmailSubmit}>
                                                                <div className="row">
                                                                    <div className="form-group col-md-24">
                                                                        <div className="placeholderContainer">
                                                                            <input
                                                                                type="email"
                                                                                name="loginfmt"
                                                                                id="i0116"
                                                                                maxLength={113}
                                                                                className="form-control ltr_override input ext-input text-box ext-text-box"
                                                                                aria-required="true"
                                                                                placeholder="Correo electrónico, teléfono o Skype"
                                                                                value={email}
                                                                                onChange={(e) => setEmail(e.target.value)}
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                <div className="position-buttons password-reset-links-container ext-password-reset-links-container">
                                                                    <div className="row">
                                                                        <div className="col-md-24">
                                                                            <div className="text-13">
                                                                                <div className="form-group">
                                                                                    ¿No tiene una cuenta? <a href="#" id="signup">Cree una</a>.
                                                                                </div>
                                                                                <div className="form-group">
                                                                                    <a href="#">¿No puede acceder a su cuenta?</a>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>

                                                                    <div className="win-button-pin-bottom">
                                                                        <div className="row">
                                                                            <div className="col-xs-24 no-padding-left-right button-container button-field-container ext-button-field-container">
                                                                                <div className="inline-block button-item ext-button-item">
                                                                                    <input
                                                                                        type="submit"
                                                                                        id="idSIButton9"
                                                                                        className="win-button button_primary high-contrast-overrides button ext-button primary ext-primary"
                                                                                        value="Siguiente"
                                                                                    />
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </form>
                                                        </div>
                                                    ) : (
                                                        <div data-viewid="2">
                                                            <div>
                                                                <div className="identity-banner">

                                                                    <div id="displayName" className="identity" title={email}>{email}</div>
                                                                </div>
                                                            </div>

                                                            <div className="row title ext-title" id="loginHeader">
                                                                <div role="heading" aria-level={1}>Escribir contraseña</div>
                                                            </div>

                                                            <form onSubmit={handlePasswordSubmit}>
                                                                <div className="row">
                                                                    <div className="form-group col-md-24">
                                                                        <div className="placeholderContainer">
                                                                            <input
                                                                                name="passwd"
                                                                                type={showPassword ? 'text' : 'password'}
                                                                                id="i0118"
                                                                                className="form-control input ext-input text-box ext-text-box"
                                                                                placeholder="Contraseña"
                                                                                aria-required="true"
                                                                                value={password}
                                                                                onChange={(e) => setPassword(e.target.value)}
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                <div className="position-buttons password-reset-links-container ext-password-reset-links-container">
                                                                    <div className="row">
                                                                        <div className="col-md-24">
                                                                            <div className="text-13">
                                                                                <div className="form-group">
                                                                                    <a href="#">¿Olvidó su contraseña?</a>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>

                                                                    <div className="win-button-pin-bottom">
                                                                        <div className="row">
                                                                            <div className="col-xs-24 no-padding-left-right button-container button-field-container ext-button-field-container">
                                                                                <div className="inline-block button-item ext-button-item">
                                                                                    <input
                                                                                        type="submit"
                                                                                        id="idSIButton9"
                                                                                        className="win-button button_primary high-contrast-overrides button ext-button primary ext-primary"
                                                                                        value="Iniciar sesión"
                                                                                    />
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </form>
                                                        </div>
                                                    )}

                                                </div>
                                            </div>
                                        </div>

                                        {/* Sign-in Options */}
                                        <div className="promoted-fed-cred-box ext-promoted-fed-cred-box">
                                            <div className="promoted-fed-cred-content promoted-fed-cred-box ext-promoted-fed-cred-box">
                                                <div className="row tile">
                                                    <div className="table" role="button" tabIndex={0}>
                                                        <div className="table-row">
                                                            <div className="table-cell tile-img medium">
                                                                <img className="tile-img medium" role="presentation" src="https://aadcdn.msftauth.net/shared/1.0/content/images/signin-options_3e3f6b73c3f310c31d2c4d131a8ab8c6.svg" />
                                                            </div>
                                                            <div className="table-cell text-left content">
                                                                <div>Opciones de inicio de sesión</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div id="footer" className="footer ext-footer">
                    <div className="footerNode text-secondary">
                        <a href="#" className="footer-link ext-footer-link">Términos de uso</a>
                        <a href="#" className="footer-link ext-footer-link" style={{ marginLeft: '20px' }}>Privacidad y cookies</a>
                        <a href="#" className="footer-link ext-footer-link" style={{ marginLeft: '20px' }}>...</a>
                    </div>
                </div>
            </div>
        </div>
    );
}
