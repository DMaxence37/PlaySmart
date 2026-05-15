// ============================================
// PlaySmart - Modales custom (remplace alert/confirm)
// ============================================

(function() {
    // Injecter les styles une fois
    if (!document.getElementById('playsmart-modal-styles')) {
        const style = document.createElement('style');
        style.id = 'playsmart-modal-styles';
        style.textContent = `
            .ps-modal-overlay {
                position: fixed;
                top: 0; left: 0;
                width: 100%; height: 100%;
                background: rgba(0, 0, 0, 0.6);
                backdrop-filter: blur(8px);
                -webkit-backdrop-filter: blur(8px);
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
                animation: psModalFadeIn 0.25s ease;
                padding: 20px;
            }
            .ps-modal {
                background: rgba(30, 30, 50, 0.95);
                backdrop-filter: blur(20px);
                -webkit-backdrop-filter: blur(20px);
                border: 1px solid rgba(255, 255, 255, 0.2);
                border-radius: 20px;
                padding: 30px 35px;
                max-width: 480px;
                width: 100%;
                box-shadow: 0 25px 80px rgba(0, 0, 0, 0.5);
                color: #f1f5f9;
                animation: psModalPop 0.3s ease;
            }
            .ps-modal-icon {
                font-size: 3rem;
                text-align: center;
                margin-bottom: 12px;
            }
            .ps-modal-title {
                font-size: 1.4rem;
                font-weight: bold;
                text-align: center;
                margin-bottom: 12px;
                color: #f1f5f9;
            }
            .ps-modal-message {
                text-align: center;
                font-size: 1rem;
                line-height: 1.5;
                margin-bottom: 25px;
                color: #f1f5f9;
                opacity: 0.9;
                white-space: pre-line;
            }
            .ps-modal-input {
                width: 100%;
                padding: 12px 16px;
                background: rgba(255, 255, 255, 0.1);
                border: 2px solid rgba(255, 255, 255, 0.2);
                border-radius: 10px;
                color: #f1f5f9;
                font-size: 1rem;
                font-family: inherit;
                margin-bottom: 20px;
                transition: all 0.2s ease;
                box-sizing: border-box;
            }
            .ps-modal-input:focus {
                outline: none;
                border-color: #fbbf24;
                background: rgba(255, 255, 255, 0.15);
            }
            .ps-modal-buttons {
                display: flex;
                gap: 12px;
                justify-content: center;
            }
            .ps-modal-btn {
                padding: 12px 28px;
                border-radius: 10px;
                border: none;
                cursor: pointer;
                font-size: 0.95rem;
                font-weight: 600;
                transition: all 0.2s ease;
                font-family: inherit;
                min-width: 110px;
            }
            .ps-modal-btn-primary {
                background: linear-gradient(135deg, #fbbf24, #f59e0b);
                color: #1f2937;
                box-shadow: 0 4px 14px rgba(251, 191, 36, 0.4);
            }
            .ps-modal-btn-primary:hover {
                transform: translateY(-2px);
                box-shadow: 0 8px 20px rgba(251, 191, 36, 0.6);
            }
            .ps-modal-btn-danger {
                background: linear-gradient(135deg, #ef4444, #dc2626);
                color: white;
                box-shadow: 0 4px 14px rgba(239, 68, 68, 0.4);
            }
            .ps-modal-btn-danger:hover {
                transform: translateY(-2px);
                box-shadow: 0 8px 20px rgba(239, 68, 68, 0.6);
            }
            .ps-modal-btn-secondary {
                background: rgba(255, 255, 255, 0.1);
                color: #f1f5f9;
                border: 1px solid rgba(255, 255, 255, 0.3);
            }
            .ps-modal-btn-secondary:hover {
                background: rgba(255, 255, 255, 0.2);
                transform: translateY(-2px);
            }
            @keyframes psModalFadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            @keyframes psModalFadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
            @keyframes psModalPop {
                from { transform: scale(0.85); opacity: 0; }
                to { transform: scale(1); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }

    function closeModal(overlay) {
        overlay.style.animation = 'psModalFadeOut 0.2s ease forwards';
        setTimeout(() => overlay.remove(), 200);
    }

    /**
     * Affiche une alerte simple (remplace alert).
     * @returns {Promise<void>}
     */
    window.psAlert = function(message, options = {}) {
        const { title = '', icon = 'ℹ️', buttonText = 'OK', type = 'primary' } = options;

        return new Promise((resolve) => {
            const overlay = document.createElement('div');
            overlay.className = 'ps-modal-overlay';
            overlay.innerHTML = `
                <div class="ps-modal" role="dialog">
                    ${icon ? `<div class="ps-modal-icon">${icon}</div>` : ''}
                    ${title ? `<div class="ps-modal-title">${title}</div>` : ''}
                    <div class="ps-modal-message">${message}</div>
                    <div class="ps-modal-buttons">
                        <button class="ps-modal-btn ps-modal-btn-${type}">${buttonText}</button>
                    </div>
                </div>
            `;
            document.body.appendChild(overlay);

            const btn = overlay.querySelector('.ps-modal-btn');
            btn.focus();
            btn.addEventListener('click', () => {
                closeModal(overlay);
                resolve();
            });
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) { closeModal(overlay); resolve(); }
            });
        });
    };

    /**
     * Confirmation (remplace confirm).
     * @returns {Promise<boolean>}
     */
    window.psConfirm = function(message, options = {}) {
        const {
            title = 'Confirmation',
            icon = '❓',
            confirmText = 'Confirmer',
            cancelText = 'Annuler',
            danger = false
        } = options;

        return new Promise((resolve) => {
            const overlay = document.createElement('div');
            overlay.className = 'ps-modal-overlay';
            overlay.innerHTML = `
                <div class="ps-modal" role="dialog">
                    <div class="ps-modal-icon">${icon}</div>
                    <div class="ps-modal-title">${title}</div>
                    <div class="ps-modal-message">${message}</div>
                    <div class="ps-modal-buttons">
                        <button class="ps-modal-btn ps-modal-btn-secondary" data-action="cancel">${cancelText}</button>
                        <button class="ps-modal-btn ps-modal-btn-${danger ? 'danger' : 'primary'}" data-action="ok">${confirmText}</button>
                    </div>
                </div>
            `;
            document.body.appendChild(overlay);

            const okBtn = overlay.querySelector('[data-action="ok"]');
            const cancelBtn = overlay.querySelector('[data-action="cancel"]');
            cancelBtn.focus();

            okBtn.addEventListener('click', () => { closeModal(overlay); resolve(true); });
            cancelBtn.addEventListener('click', () => { closeModal(overlay); resolve(false); });
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) { closeModal(overlay); resolve(false); }
            });
        });
    };

    /**
     * Saisie de texte (remplace prompt).
     * @returns {Promise<string|null>}
     */
    window.psPrompt = function(message, options = {}) {
        const {
            title = 'Saisie',
            icon = '✏️',
            placeholder = '',
            defaultValue = '',
            confirmText = 'Valider',
            cancelText = 'Annuler',
            maxLength = 30
        } = options;

        return new Promise((resolve) => {
            const overlay = document.createElement('div');
            overlay.className = 'ps-modal-overlay';
            overlay.innerHTML = `
                <div class="ps-modal" role="dialog">
                    <div class="ps-modal-icon">${icon}</div>
                    <div class="ps-modal-title">${title}</div>
                    <div class="ps-modal-message">${message}</div>
                    <input type="text" class="ps-modal-input" placeholder="${placeholder}" value="${defaultValue}" maxlength="${maxLength}">
                    <div class="ps-modal-buttons">
                        <button class="ps-modal-btn ps-modal-btn-secondary" data-action="cancel">${cancelText}</button>
                        <button class="ps-modal-btn ps-modal-btn-primary" data-action="ok">${confirmText}</button>
                    </div>
                </div>
            `;
            document.body.appendChild(overlay);

            const input = overlay.querySelector('.ps-modal-input');
            const okBtn = overlay.querySelector('[data-action="ok"]');
            const cancelBtn = overlay.querySelector('[data-action="cancel"]');

            setTimeout(() => { input.focus(); input.select(); }, 50);

            const submit = () => {
                const val = input.value.trim();
                closeModal(overlay);
                resolve(val || null);
            };
            const cancel = () => { closeModal(overlay); resolve(null); };

            okBtn.addEventListener('click', submit);
            cancelBtn.addEventListener('click', cancel);
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') submit();
                if (e.key === 'Escape') cancel();
            });
            overlay.addEventListener('click', (e) => { if (e.target === overlay) cancel(); });
        });
    };

    /**
     * Choix entre plusieurs options.
     * Le message peut contenir du HTML.
     * Options : { title, icon, cancelText, layout: 'horizontal' | 'vertical' }
     * @returns {Promise<string|null>}
     */
    window.psSelect = function(message, choices, options = {}) {
        const {
            title = 'Choisis',
            icon = '🎯',
            cancelText = 'Annuler',
            layout = 'vertical'  // par défaut vertical (mieux pour labels longs)
        } = options;

        return new Promise((resolve) => {
            const overlay = document.createElement('div');
            overlay.className = 'ps-modal-overlay';
            const btnStyle = layout === 'vertical'
                ? 'margin: 5px 0; width: 100%;'
                : 'margin: 5px; flex: 1 1 auto; min-width: 100px;';
            const choicesHtml = choices.map(c =>
                `<button class="ps-modal-btn ps-modal-btn-primary" data-value="${c.value}" style="${btnStyle}">${c.label}</button>`
            ).join('');
            const buttonsContainerStyle = layout === 'vertical'
                ? 'flex-direction: column; gap: 0;'
                : 'flex-wrap: wrap;';
            overlay.innerHTML = `
                <div class="ps-modal" role="dialog">
                    <div class="ps-modal-icon">${icon}</div>
                    <div class="ps-modal-title">${title}</div>
                    <div class="ps-modal-message" style="text-align: left;">${message}</div>
                    <div class="ps-modal-buttons" style="${buttonsContainerStyle}">${choicesHtml}</div>
                    <div class="ps-modal-buttons" style="margin-top: 15px;">
                        <button class="ps-modal-btn ps-modal-btn-secondary" data-action="cancel">${cancelText}</button>
                    </div>
                </div>
            `;
            document.body.appendChild(overlay);

            overlay.querySelectorAll('[data-value]').forEach(btn => {
                btn.addEventListener('click', () => {
                    closeModal(overlay);
                    resolve(btn.dataset.value);
                });
            });
            overlay.querySelector('[data-action="cancel"]').addEventListener('click', () => {
                closeModal(overlay); resolve(null);
            });
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) { closeModal(overlay); resolve(null); }
            });
        });
    };

    /**
     * Modale custom avec contenu HTML libre + boutons OK/Annuler.
     * Renvoie un objet avec les valeurs des champs nommés, ou null si annulé.
     * @param {string} title
     * @param {string} bodyHtml - HTML du corps (peut contenir des input/select avec data-field)
     * @param {object} options - { icon, confirmText, cancelText, onRender(modal) }
     * @returns {Promise<object|null>}
     */
    window.psFormModal = function(title, bodyHtml, options = {}) {
        const {
            icon = '✏️',
            confirmText = 'Valider',
            cancelText = 'Annuler',
            onRender = null,
            validate = null
        } = options;

        return new Promise((resolve) => {
            const overlay = document.createElement('div');
            overlay.className = 'ps-modal-overlay';
            overlay.innerHTML = `
                <div class="ps-modal" role="dialog" style="max-width: 520px;">
                    <div class="ps-modal-icon">${icon}</div>
                    <div class="ps-modal-title">${title}</div>
                    <div class="ps-form-body">${bodyHtml}</div>
                    <div class="ps-modal-buttons" style="margin-top: 20px;">
                        <button class="ps-modal-btn ps-modal-btn-secondary" data-action="cancel">${cancelText}</button>
                        <button class="ps-modal-btn ps-modal-btn-primary" data-action="ok">${confirmText}</button>
                    </div>
                </div>
            `;
            document.body.appendChild(overlay);

            const modal = overlay.querySelector('.ps-modal');
            if (onRender) onRender(modal);

            const okBtn = overlay.querySelector('[data-action="ok"]');
            const cancelBtn = overlay.querySelector('[data-action="cancel"]');

            const collectValues = () => {
                const result = {};
                modal.querySelectorAll('[data-field]').forEach(el => {
                    result[el.dataset.field] = el.value;
                });
                return result;
            };

            okBtn.addEventListener('click', () => {
                const values = collectValues();
                if (validate) {
                    const err = validate(values);
                    if (err) {
                        // Afficher l'erreur dans la modale (zone .ps-form-error)
                        let errEl = modal.querySelector('.ps-form-error');
                        if (!errEl) {
                            errEl = document.createElement('div');
                            errEl.className = 'ps-form-error';
                            errEl.style.cssText = 'color: #fca5a5; font-size: 0.85rem; margin-top: 10px; text-align: center;';
                            modal.querySelector('.ps-form-body').appendChild(errEl);
                        }
                        errEl.textContent = err;
                        return;
                    }
                }
                closeModal(overlay);
                resolve(values);
            });

            cancelBtn.addEventListener('click', () => {
                closeModal(overlay); resolve(null);
            });
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) { closeModal(overlay); resolve(null); }
            });
        });
    };
})();
