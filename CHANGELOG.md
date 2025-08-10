# Changelog - Sistema JETs 2025

## [1.3.0] - 2025-01-15

### Adição de Novas Modalidades

#### ✨ Novas Funcionalidades
- **Vôlei de Quadra Masculino**: Nova modalidade adicionada ao sistema
- **Vôlei de Quadra Feminino**: Nova modalidade adicionada ao sistema
- **Funcionalidades Completas**: Ambas as modalidades têm todas as funcionalidades das demais modalidades

#### 🔧 Implementação Técnica
- **Tabs Dinâmicas**: Novas abas criadas automaticamente no sistema
- **Formulários de Administração**: Opções adicionadas nos selects de modalidade
- **Filtros de Gerenciamento**: Novas opções nos filtros de modalidade
- **Relatórios PDF**: Inclusão das novas modalidades nos relatórios

#### 📊 Benefícios para o Usuário
- **Mais Opções Esportivas**: Sistema agora suporta 14 modalidades no total
- **Consistência**: Mesmas funcionalidades e interface das demais modalidades
- **Organização**: Modalidades organizadas logicamente (Vôlei de Quadra antes de Vôlei de Praia)

#### 📁 Arquivos Modificados
- `index.html`: Adicionadas novas modalidades na lista de tabs
- `admin.html`: Adicionadas opções nos selects e listas de modalidades
- `gerenciar.html`: Adicionadas opções nos filtros e listas de modalidades
- `README.md`: Atualizada documentação com novas modalidades

---

## [1.2.1] - 2025-01-08

### Correções no Sistema de Contagem de Visitantes

#### 🔧 Correções Técnicas
- **Importação da função `push`**: Adicionada importação correta no `index.html`
- **Método de inserção**: Alterado de `set()` para `push()` para evitar sobrescrita
- **Limpeza de sessões**: Adicionada função para limpar sessões antigas (24h)
- **Logs melhorados**: Adicionados logs detalhados para debug
- **Dados adicionais**: Incluídos data e hora nos registros de visitantes

#### 🧪 Ferramentas de Teste
- **Página de teste**: Criado `teste-contador.html` para verificar funcionamento
- **Debug em tempo real**: Interface para testar e monitorar o sistema
- **Verificação de Firebase**: Função para verificar dados no banco

#### 📁 Arquivos Modificados
- `index.html`: Corrigida importação e método de inserção
- `teste-contador.html`: Nova página de teste (criada)

---

## [1.2.0] - 2025-01-08

### Estatísticas de Visitantes no Painel Admin

#### ✨ Novas Funcionalidades
- **Contador de Visitantes**: Adicionado painel de estatísticas no admin mostrando total de visitantes
- **Visualização em Tempo Real**: Estatísticas atualizadas automaticamente quando novos visitantes acessam
- **Interface Moderna**: Design responsivo com ícone e layout profissional

#### 🔧 Melhorias Técnicas
- **Integração com Firebase**: Utiliza o mesmo sistema de contagem do `index.html`
- **Função de Carregamento**: `carregarEstatisticasVisitantes()` busca dados do Firebase
- **Formatação de Números**: Exibe total com formatação brasileira (ex: 1.234)

#### 📊 Benefícios para o Administrador
- **Visão Geral**: Acompanha o alcance do site em tempo real
- **Métricas de Sucesso**: Monitora o engajamento dos usuários
- **Interface Intuitiva**: Fácil visualização das estatísticas

#### 📁 Arquivos Modificados
- `admin.html`: Adicionada seção de estatísticas e função de carregamento

---

## [1.1.0] - 2025-01-08

### Melhorias no Sistema de Relatórios PDF

#### ✨ Novas Funcionalidades
- **Orientação Paisagem**: Os relatórios PDF agora são gerados em orientação paisagem (landscape) para melhor aproveitamento do espaço
- **Layout Otimizado**: Melhor organização das informações em duas colunas para aproveitar o espaço horizontal
- **Quebra de Texto Inteligente**: Textos longos são automaticamente quebrados em múltiplas linhas para evitar corte

#### 🔧 Melhorias Técnicas
- **Ajuste de Coordenadas**: Todas as posições de texto foram recalculadas para orientação paisagem
- **Limites de Página**: Ajustados os limites de altura da página (de 250 para 180 pontos)
- **Centralização**: Títulos e rodapés centralizados corretamente na nova orientação

#### 📊 Benefícios para o Usuário
- **Sem Corte de Texto**: Os textos não são mais cortados nas bordas do PDF
- **Melhor Legibilidade**: Informações organizadas de forma mais clara e legível
- **Aproveitamento do Espaço**: Melhor uso do espaço horizontal disponível
- **Especialmente para Atletismo**: Informações dos atletas ficam mais organizadas e completas

#### 📁 Arquivos Modificados
- `admin.html`: Função de geração de relatório PDF atualizada
- `gerenciar.html`: Função de geração de relatório PDF atualizada

#### 🎯 Problema Resolvido
- **Antes**: Relatórios em retrato cortavam textos longos, especialmente em provas de atletismo
- **Depois**: Relatórios em paisagem com layout otimizado e sem corte de informações

---

## [1.0.0] - 2025-01-01

### Versão Inicial
- Sistema completo de gerenciamento de resultados dos JETs 2025
- Interface responsiva para desktop e mobile
- Integração com Firebase para armazenamento de dados
- Sistema de autenticação para administradores
- Geração de relatórios PDF básica 