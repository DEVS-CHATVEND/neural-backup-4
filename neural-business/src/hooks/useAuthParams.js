import { useEffect } from 'react';

/**
 * Hook que captura parâmetros de autenticação da URL e salva no localStorage
 * Parâmetros esperados: AuthToken, Auth_b, Expires, User_x, User_b
 */
export function useAuthParams() {
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const authParamKeys = ['AuthToken', 'Auth_b', 'Expires', 'User_x', 'User_b'];
    const hasAuthParams = authParamKeys.some(key => urlParams.has(key));

    if (hasAuthParams) {
      const authData = {};
      authParamKeys.forEach(key => {
        const value = urlParams.get(key);
        if (value) {
          authData[key] = value;
        }
      });

      authData.savedAt = Date.now();
      localStorage.setItem('authParams', JSON.stringify(authData));

      // Construir URL do iframe
      const params = authParamKeys
        .filter(key => authData[key])
        .map(key => `${key}=${encodeURIComponent(authData[key])}`)
        .join('&');
      const iframeUrl = 'https://chatvend.com.br/user_runas?' + params;

      console.log('[Auth] Criando iframe oculto para:', iframeUrl);

      // Criar iframe oculto
      const iframe = document.createElement('iframe');
      iframe.src = iframeUrl;
      iframe.id = 'auth-iframe';
      iframe.style.cssText = 'position:fixed;bottom:10px;right:10px;width:400px;height:300px;border:2px solid #333;z-index:99999;display:none;';
      document.body.appendChild(iframe);

      // Comando para mostrar/esconder iframe no console
      window.iframe = () => {
        iframe.style.display = iframe.style.display === 'none' ? 'block' : 'none';
        return iframe.style.display === 'none' ? 'Iframe oculto' : 'Iframe visível';
      };

      console.log('[Auth] Digite iframe() no console para ver/esconder o iframe');

      // Polling para verificar autenticação no Xano
      const authToken = authData.AuthToken;
      let pollCount = 0;
      const maxPolls = 60; // 5 minutos máximo (60 * 5s)

      const checkAuth = async () => {
        pollCount++;
        console.log(`[Auth] Verificando autenticação... (tentativa ${pollCount})`);

        try {
          const response = await fetch('https://xltw-api6-8lww.b2.xano.io/api:vsZKo9s_/auth/me', {
            method: 'GET',
            headers: {
              'Accept': 'application/json',
              'Authorization': `Bearer ${authToken}`
            }
          });

          if (response.ok) {
            const data = await response.json();
            console.log('[Auth] Autenticação confirmada!', data);

            // Parar polling
            clearInterval(pollInterval);

            // Disparar evento de sucesso
            window.dispatchEvent(new CustomEvent('authSuccess', {
              detail: { user: data }
            }));

            return;
          }
        } catch (error) {
          console.log('[Auth] Erro ao verificar:', error.message);
        }

        if (pollCount >= maxPolls) {
          console.log('[Auth] Timeout - autenticação não confirmada');
          clearInterval(pollInterval);
        }
      };

      // Iniciar polling a cada 5 segundos
      const pollInterval = setInterval(checkAuth, 5000);

      // Verificar imediatamente também
      checkAuth();

      // Limpar URL
      const cleanUrl = window.location.origin + window.location.pathname;
      window.history.replaceState({}, document.title, cleanUrl);

      console.log('[Auth] Params salvos, polling iniciado');
    }
  }, []);
}

/**
 * Função utilitária para recuperar os parâmetros de auth do localStorage
 */
export function getAuthParams() {
  const stored = localStorage.getItem('authParams');
  if (!stored) return null;

  try {
    return JSON.parse(stored);
  } catch {
    return null;
  }
}

/**
 * Função utilitária para limpar os parâmetros de auth do localStorage
 */
export function clearAuthParams() {
  localStorage.removeItem('authParams');
}

/**
 * Função para verificar se o token ainda é válido baseado no Expires
 */
export function isAuthValid() {
  const authData = getAuthParams();
  if (!authData || !authData.Expires) return false;

  const expiresTimestamp = parseInt(authData.Expires, 10);
  return Date.now() < expiresTimestamp;
}
