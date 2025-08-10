# 🔧 Troubleshooting - Sistema JETs

## 🚨 Problemas Comuns e Soluções

### 1. **Firebase não está salvando/baixando dados**

#### **Possíveis Causas:**

**A. Regras do Firebase muito restritivas**
- Vá para o [Console do Firebase](https://console.firebase.google.com)
- Selecione seu projeto `jets-8a4be`
- Vá em "Realtime Database" → "Rules"
- Verifique se as regras permitem leitura/escrita

**Regras recomendadas para teste:**
```json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
```

**B. Problema de CORS (Cross-Origin)**
- O Firebase precisa de HTTPS para funcionar
- Certifique-se de que está usando HTTPS no Netlify
- Não funciona com `file://` (arquivo local)

**C. Configuração do Firebase incorreta**
- Verifique se o `firebase-config.js` está correto
- Confirme se a API Key está válida

### 2. **Como Testar a Conexão**

**A. Use a página de debug:**
1. Acesse: `https://seu-site.netlify.app/debug.html`
2. Clique em "Testar Conexão"
3. Verifique os logs na tela

**B. Verifique o Console do Navegador:**
1. Abra o DevTools (F12)
2. Vá na aba "Console"
3. Procure por erros em vermelho
4. Teste no admin.html e veja os logs detalhados

### 3. **Passos para Resolver**

#### **Passo 1: Verificar Regras do Firebase**
1. Acesse [Firebase Console](https://console.firebase.google.com)
2. Selecione o projeto `jets-8a4be`
3. Vá em "Realtime Database"
4. Clique em "Rules"
5. Cole as regras permissivas acima
6. Clique em "Publish"

#### **Passo 2: Testar Conexão**
1. Acesse `https://seu-site.netlify.app/debug.html`
2. Clique em "Testar Conexão"
3. Se der erro, verifique as regras

#### **Passo 3: Verificar Console**
1. Abra o admin.html
2. Pressione F12
3. Vá na aba "Console"
4. Tente salvar uma partida
5. Veja os logs detalhados

### 4. **URLs para Testar**

**Página Principal:**
```
https://musical-entremet-81c1cb.netlify.app
```

**Admin:**
```
https://musical-entremet-81c1cb.netlify.app/admin.html
```

**Debug:**
```
https://musical-entremet-81c1cb.netlify.app/debug.html
```

### 5. **Logs de Erro Comuns**

**Erro: "Permission denied"**
- Problema nas regras do Firebase
- Solução: Liberar regras temporariamente

**Erro: "Network error"**
- Problema de CORS
- Solução: Usar HTTPS

**Erro: "Invalid API key"**
- Configuração incorreta
- Solução: Verificar firebase-config.js

### 6. **Contato para Suporte**

Se os problemas persistirem:
1. Verifique o console do navegador
2. Teste com a página debug.html
3. Verifique as regras do Firebase
4. Confirme se está usando HTTPS

---

**Última atualização:** Janeiro 2025 