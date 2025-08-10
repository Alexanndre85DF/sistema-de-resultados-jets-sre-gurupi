# 🏆 Sistema de Resultados JETs - SRE Gurupi

Sistema moderno e responsivo para gerenciamento completo de partidas dos Jogos Escolares do Tocantins (JETs).

## 📋 Funcionalidades

### Página Principal (`index.html`) - **APENAS VISUALIZAÇÃO**
- **Visual Moderno**: Design limpo e profissional com gradiente de cores
- **Sistema de Abas**: Navegação intuitiva entre modalidades (cada modalidade em aba separada)
- **Cards de Partidas**: Exibição detalhada com status, placar e informações
- **Status Visual**: Badges coloridos para agendada, em andamento e finalizada
- **Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **Tempo Real**: Atualização automática via Firebase
- **Ordenação**: Partidas ordenadas por data (mais recentes primeiro)
- **Acesso Restrito**: Sem botões de administração (apenas visualização)

### Painel Administrativo (`admin.html`) - **EXCLUSIVO PARA ADMIN**
- **Acesso Direto**: Acesse via URL `admin.html`
- **Gerenciamento Completo**: Sistema para registrar partidas completas
- **Fases da Competição**: Grupos, eliminatórias, semifinal, final
- **Dados da Partida**: Equipes, local, data/horário
- **Sistema de Placar**: Campos para placar de cada equipe
- **Status da Partida**: Agendada, em andamento, finalizada
- **Observações**: Campo para informações adicionais
- **Validação**: Campos obrigatórios e feedback visual

## 🎨 Design Features

- **Gradiente Moderno**: Background com gradiente roxo/azul
- **Cards Elevados**: Sombras e bordas arredondadas
- **Animações Suaves**: Transições e hover effects
- **Ícones**: Emojis para cada modalidade esportiva
- **Status Badges**: Cores diferentes para cada status
- **Layout Responsivo**: Grid adaptativo para diferentes telas

## 📱 Responsividade

O sistema é totalmente responsivo com breakpoints para:
- **Desktop**: Layout completo com todas as funcionalidades
- **Tablet** (768px): Ajustes de padding e tamanhos
- **Mobile** (480px): Layout otimizado para telas pequenas

## 🚀 Como Usar

### Para Visualizar Partidas (Público)
1. Abra `index.html` no navegador
2. Navegue pelas abas das modalidades (cada modalidade em aba separada)
3. Visualize partidas com status, placar e informações
4. As partidas são atualizadas automaticamente
5. **Sem acesso administrativo** - apenas visualização

### Para Gerenciar Partidas (Administradores)
1. Acesse diretamente `admin.html` (URL exclusiva)
2. Preencha os campos obrigatórios:
   - **Modalidade**: Selecione a modalidade esportiva
   - **Fase**: Escolha a fase da competição
   - **Equipes**: Digite os nomes das equipes
   - **Local**: Local da partida
   - **Data/Horário**: Quando a partida acontecerá
   - **Status**: Estado atual da partida
3. **Opcional**: Preencha o placar se a partida já aconteceu
4. **Opcional**: Adicione observações
5. Clique em "Salvar Partida"

## 🛠️ Tecnologias

- **HTML5**: Estrutura semântica
- **CSS3**: Estilização moderna com Grid e Flexbox
- **JavaScript ES6+**: Funcionalidades dinâmicas
- **Firebase Realtime Database**: Armazenamento e sincronização
- **Design Responsivo**: Mobile-first approach

## 📊 Modalidades Suportadas

- ⚽ Futsal (Masculino e Feminino)
- 🏐 Vôlei de Quadra (Masculino e Feminino)
- 🏐 Vôlei de Praia (Masculino e Feminino)
- 🤾 Handebol (Masculino e Feminino)
- 🏓 Tênis de Mesa (Masculino e Feminino)
- ♟️ Xadrez (Masculino e Feminino)
- 🏃 Atletismo (Masculino e Feminino)

## 🏆 Fases da Competição

- 📋 Fase de Grupos
- 🏆 Oitavas de Final
- 🏆 Quartas de Final
- 🏆 Semifinal
- 🏆 Final
- 🥉 Disputa 3º Lugar

## 📊 Status das Partidas

- 📅 **Agendada**: Partida programada, ainda não aconteceu
- ⚽ **Em Andamento**: Partida acontecendo no momento
- 🏁 **Finalizada**: Partida concluída com resultado

## 🔧 Configuração Firebase

O sistema está configurado para usar o Firebase Realtime Database. As configurações estão em `firebase-config.js`.

## 📝 Estrutura de Dados

```json
{
  "partidas": {
    "Futsal Masculino": [
      {
        "modalidade": "Futsal Masculino",
        "fase": "Fase de Grupos",
        "equipe1": "Gurupi",
        "equipe2": "Formoso",
        "local": "Ginásio Municipal",
        "horario": "15/01/2025, 14:30",
        "placar1": 2,
        "placar2": 1,
        "status": "finalizada",
        "observacoes": "Partida muito disputada",
        "timestamp": "2025-01-15T10:30:00.000Z"
      }
    ]
  }
}
```

## 🎯 Funcionalidades Avançadas

### Sistema de Status
- **Agendada**: Partida registrada mas ainda não aconteceu
- **Em Andamento**: Partida acontecendo (pode atualizar placar)
- **Finalizada**: Partida com resultado final

### Gerenciamento de Placar
- Campos opcionais para placar
- Exibição visual do placar quando disponível
- Formato "Equipe 1 VS Equipe 2"

### Informações Detalhadas
- Local da partida
- Data e horário formatados
- Observações opcionais
- Timestamp de criação

### Separação por Modalidades
- **Cada modalidade em aba separada**
- **Nenhuma mistura** entre modalidades
- **Organização clara** e intuitiva

## 🎯 Melhorias Implementadas

- ✅ Sistema completo de gerenciamento de partidas
- ✅ Status visual com badges coloridos
- ✅ Campos para placar e informações detalhadas
- ✅ Fases da competição organizadas
- ✅ Design moderno e responsivo
- ✅ Navegação intuitiva por abas
- ✅ Feedback visual para usuários
- ✅ Estados de loading e erro
- ✅ Animações suaves
- ✅ Interface administrativa completa
- ✅ **Separação clara entre visualização e administração**
- ✅ **Modalidades organizadas em abas separadas**

---

**Desenvolvido para SRE Gurupi - 2025** 