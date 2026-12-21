/** Lightweight interface localization for English and Brazilian Portuguese. */
export type UiLanguage = "en" | "pt-BR";
const KEY = "tryping.ui-language";
const translations: Record<string, string> = {
  "Settings": "Configurações",
  "Change language": "Mudar idioma",
  "Private rooms, between browsers.": "Salas privadas, entre navegadores.",
  "Chat, send files of any size and call, peer-to-peer and end-to-end encrypted. No account, no server in the middle, nothing stored.": "Converse, envie arquivos de qualquer tamanho e faça chamadas com criptografia ponta a ponta e conexão direta entre pessoas. Sem conta, sem servidor intermediário e sem armazenamento.",
  "New room": "Nova sala",
  "Send files": "Enviar arquivos",
  "Schedule a meeting": "Agendar reunião",
  "or join one": "ou entre em uma sala",
  "Paste a room link": "Cole o link de uma sala",
  "Room link": "Link da sala",
  "Scan a QR code": "Ler código QR",
  "Join": "Entrar",
  "Room passphrase": "Senha da sala",
  "Add a room passphrase (optional)": "Adicionar senha à sala (opcional)",
  "Shared separately from the link": "Compartilhada separadamente do link",
  "Mixed into the room key. Send the link and the passphrase through two different channels.": "A senha é combinada à chave da sala. Envie o link e a senha por canais diferentes.",
  "How it works": "Como funciona",
  "Scan a room QR code": "Escanear QR Code da sala",
  "Loading…": "Carregando…",
  "How TryPing works": "Como o TryPing funciona",
  "How Veil works": "Como o TryPing funciona",
  "A room is a random 256-bit key. It lives in the part of the link after": "Uma sala usa uma chave aleatória de 256 bits. Ela fica na parte do link depois de",
  "Nothing is stored: close the tab and the conversation is gone.": "Nada é armazenado: ao fechar a aba, a conversa desaparece.",
  "Your name": "Seu nome",
  "How others will see you": "Como as outras pessoas verão você",
  "Ready to join?": "Pronto para entrar?",
  "Join the files room": "Entrar na sala de arquivos",
  "Camera is off": "Câmera desligada",
  "Microphone on": "Microfone ligado",
  "Microphone off": "Microfone desligado",
  "Microphone input level": "Nível de entrada do microfone",
  "Room passphrase (if any)": "Senha da sala (se houver)",
  "Leave empty if there is none": "Deixe vazio se não houver senha",
  "Joining…": "Entrando…",
  "Join room": "Entrar na sala",
  "No camera or microphone here: you will see the files people send, and can send your own.": "Não há câmera ou microfone nesta sala: você verá os arquivos enviados e poderá enviar os seus.",
  "You can turn your camera and microphone on later.": "Você poderá ligar a câmera e o microfone depois.",
  "End-to-end encrypted chat, files and media": "Chat, arquivos e mídia criptografados ponta a ponta",
  "Direct peer-to-peer connections": "Conexões diretas entre participantes",
  "The room key never leaves the link": "A chave da sala nunca sai do link",
  "Invite people": "Convidar pessoas",
  "Invite method": "Método de convite",
  "QR code of the room link": "QR Code do link da sala",
  "Join my Veil room": "Entre na minha sala TryPing",
  "That is not a Veil code.": "Esse não é um código TryPing.",
  "One person creates an invite code and shows it.": "Uma pessoa cria um código de convite e o mostra.",
  "The other pastes or scans it, and shows back the answer code.": "A outra pessoa cola ou escaneia o código e mostra o código de resposta.",
  "The first person pastes or scans the answer.": "A primeira pessoa cola ou escaneia a resposta.",
  "Invite code: show it to the other person": "Código de convite: mostre à outra pessoa",
  "Answer code: show it back": "Código de resposta: mostre de volta",
  "Invite code": "Código de convite",
  "Answer code": "Código de resposta",
  "Copied": "Copiado",
  "Copy": "Copiar",
  "Paste a code": "Cole um código",
  "Chat": "Conversa",
  "Close chat": "Fechar conversa",
  "Message": "Mensagem",
  "Send": "Enviar",
  "Send a file": "Enviar arquivo",
  "Show original": "Mostrar original",
  "Translating…": "Traduzindo…",
  "Translate": "Traduzir",
  "Sent": "Enviada",
  "People": "Pessoas",
  "Waiting for others": "Aguardando outras pessoas",
  "Waiting for others to join": "Aguardando outras pessoas entrarem",
  "in the room": "na sala",
  "Invite": "Convidar",
  "E2EE media": "Mídia E2EE",
  "Audio and video frames are encrypted end to end, with post-quantum keys": "Áudio e vídeo são criptografados ponta a ponta com chaves pós-quânticas",
  "You opened another room link: leave this room to join it.": "Você abriu o link de outra sala: saia desta sala para entrar nela.",
  "Stay in this room": "Continuar nesta sala",
  "You're offline. The room reconnects when the network comes back.": "Você está offline. A sala se reconectará quando a conexão voltar.",
  "Drop to share with the room": "Solte aqui para compartilhar com a sala",
  "(you)": "(você)",
  "This device": "Este dispositivo",
  "Verification failed · disconnected": "Falha na verificação · desconectado",
  "Reached through the mesh": "Conectado pela rede P2P",
  "Verified": "Verificado",
  "Verify": "Verificar",
  "Connection settings apply the next time you join a room.": "As configurações de conexão serão aplicadas na próxima vez que você entrar em uma sala.",
  "How peers find each other": "Como os participantes se encontram",
  "Used only to exchange the first, encrypted connection offer. Relays and trackers see ciphertext and a topic that changes every day, never who you are talking to.": "Usado apenas para trocar a primeira oferta de conexão criptografada. Os relays e trackers veem dados criptografados e um tópico que muda diariamente, nunca com quem você está falando.",
  "Nostr relays": "Relays Nostr",
  "Ephemeral events, never stored": "Eventos temporários, nunca armazenados",
  "WebTorrent trackers": "Rastreadores WebTorrent",
  "Public trackers as a rendezvous": "Rastreadores públicos para encontro",
  "Manual connect": "Conexão manual",
  "Exchange codes by QR or copy-paste, no network": "Troque códigos por QR ou copiar e colar, sem rede",
  "Network traversal": "Travessia de rede",
  "STUN servers": "Servidores STUN",
  "They see your public IP address, nothing else. Leave empty for local networks only.": "Eles veem seu endereço IP público, nada além disso. Deixe vazio para usar apenas redes locais.",
  "TURN server (optional)": "Servidor TURN (opcional)",
  "Username": "Usuário",
  "Credential": "Credencial",
  "Reset to defaults": "Restaurar padrões",
  "Save": "Salvar",
  "Storage for this site is full or blocked: these settings apply now but will be lost on reload.": "O armazenamento deste site está cheio ou bloqueado: estas configurações serão aplicadas agora, mas serão perdidas ao recarregar.",
  "A new version of TryPing is available.": "Uma nova versão do TryPing está disponível.",
  "A new version of Veil is available.": "Uma nova versão do TryPing está disponível.",
  "Reload": "Recarregar",
  "You're offline. Rooms need a network to connect.": "Você está offline. As salas precisam de uma conexão para funcionar.",
  "That doesn't look like a Veil room link.": "Esse não parece ser um link de sala do TryPing.",
  "This link looks incomplete. Ask for it again.": "Este link parece incompleto. Peça para enviarem novamente.",
  "Could not open the room. Check your connection and try again.": "Não foi possível abrir a sala. Verifique sua conexão e tente novamente.",
  "Back": "Voltar",
  "Layout": "Layout",
  "Auto": "Automático",
  "Grid": "Grade",
  "Spotlight": "Destaque",
  "Large when someone shares or you pin": "Amplia quando alguém compartilha ou você fixa",
  "Everyone the same size": "Todos do mesmo tamanho",
  "One in large, the rest beside": "Uma pessoa em destaque, as outras ao lado",
  "Camera picture": "Imagem da câmera",
  "Room controls": "Controles da sala",
  "Call controls": "Controles da chamada",
  "Mute microphone": "Silenciar microfone",
  "Unmute microphone": "Ativar microfone",
  "Turn camera off": "Desligar câmera",
  "Turn camera on": "Ligar câmera",
  "Stop sharing screen": "Parar compartilhamento de tela",
  "Share screen": "Compartilhar tela",
  "Stop recording": "Parar gravação",
  "Start recording": "Iniciar gravação",
  "Hide files": "Ocultar arquivos",
  "Show files": "Mostrar arquivos",
  "Hide chat": "Ocultar conversa",
  "Show chat": "Mostrar conversa",
  "Leave room": "Sair da sala",
  "Language": "Idioma",
  "English": "Inglês",
  "Português (Brasil)": "Português (Brasil)",
  "How TryPing protects you": "Como o TryPing protege você",
  "Camera or microphone access was denied or is unavailable.": "O acesso à câmera ou ao microfone foi negado ou está indisponível.",
  "The selected device is unavailable: using the system default.": "O dispositivo selecionado não está disponível: usando o padrão do sistema.",
  "Files": "Arquivos",
  "Share": "Compartilhar",
  "Close": "Fechar",
  "Cancel": "Cancelar",
  "Done": "Concluído",
  "Recording": "Gravação",
  "Start": "Iniciar",
  "Stop": "Parar",
  "Download": "Baixar",
  "Delete": "Excluir",
  "Connection": "Conexão",
  "Connected": "Conectado",
  "Connecting…": "Conectando…",
  "Disconnected": "Desconectado",
  "Waiting for someone to join": "Aguardando alguém entrar",
  "Copy link": "Copiar link",
  "Copied to clipboard": "Copiado para a área de transferência",
  "Share this room": "Compartilhar esta sala",
  "Invite someone": "Convidar alguém",
  "Room link copied": "Link da sala copiado",
  "No one else is here yet.": "Ainda não há mais ninguém aqui.",
  "You are the only person in this room.": "Você é a única pessoa nesta sala.",
  "Files room": "Sala de arquivos",
  "Chat room": "Sala de conversa",
  "Call": "Chamada",
  "Video": "Vídeo",
  "Audio": "Áudio",
  "Camera": "Câmera",
  "Microphone": "Microfone",
  "Screen": "Tela",
  "Allow": "Permitir",
  "Deny": "Negar",
  "Permission required": "Permissão necessária",
  "Try again": "Tentar novamente",
  "Settings saved": "Configurações salvas",
  "Reset": "Redefinir",
  "This room is encrypted end to end.": "Esta sala é criptografada ponta a ponta.",
  "End-to-end encryption": "Criptografia ponta a ponta",
  "No account needed": "Não é necessário criar conta",
  "No server in the middle": "Sem servidor intermediário",
  "Choose files or drop them here": "Escolha arquivos ou solte-os aqui",
  "Nobody can receive yet: invite people with the room link.": "Ninguém pode receber ainda: convide pessoas usando o link da sala.",
  "No files yet. Files sent to the room appear here.": "Ainda não há arquivos. Os arquivos enviados para a sala aparecerão aqui.",
  "Title (optional)": "Título (opcional)",
  "Date": "Data",
  "Start time": "Horário de início",
  "Duration": "Duração",
  "Room": "Sala",
  "Microphone & camera": "Microfone e câmera",
  "Device names appear once you allow access: start a test below.": "Os nomes dos dispositivos aparecerão quando você permitir o acesso: inicie um teste abaixo.",
  "Screen sharing": "Compartilhamento de tela",
  "Changes apply to your call right away.": "As alterações são aplicadas imediatamente à sua chamada.",
  "Language and AI": "Idioma e IA",
  "What messages in other languages are translated into.": "Para qual idioma as mensagens em outros idiomas serão traduzidas.",
  "Built into this browser": "Integrado a este navegador",
  "Checking…": "Verificando…",
  "Network": "Rede",
  "Peers": "Participantes",
  "No one else is in the room yet.": "Ainda não há mais ninguém na sala.",
  "Rendezvous": "Ponto de encontro",
  "which your browser never sends to any server, GitHub Pages included.": "que o navegador nunca envia a nenhum servidor, nem mesmo ao GitHub Pages.",
  "To find each other, members post sealed messages on public Nostr relays and WebTorrent trackers (or exchange codes by hand). Those services only see ciphertext under a topic that changes every day.": "Para se encontrarem, os participantes publicam mensagens seladas em relays públicos do Nostr e rastreadores WebTorrent (ou trocam códigos manualmente). Esses serviços veem apenas dados criptografados sob um tópico que muda diariamente.",
  "As soon as one direct connection exists, everything else goes through the encrypted peer-to-peer mesh.": "Assim que uma conexão direta é estabelecida, todo o restante passa pela rede P2P criptografada.",
  "Every link is encrypted twice: by WebRTC (DTLS, classical) and by TryPing's own layer,": "Cada conexão é criptografada duas vezes: pelo WebRTC (DTLS, clássico) e pela própria camada do TryPing,",
  "bound to the room key and to both ends of the connection. TryPing's layer is post-quantum:": "vinculada à chave da sala e às duas pontas da conexão. A camada do TryPing é pós-quântica:",
  "Compare the four emojis with someone to rule out any interception.": "Compare os quatro emojis com outra pessoa para descartar qualquer interceptação.",
  "Nothing is stored": "Nada é armazenado",
  "Open settings": "Abrir configurações",
  "More options": "Mais opções",
};

let language: UiLanguage = readLanguage();
function readLanguage(): UiLanguage {
  try { return localStorage.getItem(KEY) === "pt-BR" ? "pt-BR" : "en"; } catch { return "en"; }
}
export function currentUiLanguage(): UiLanguage { return language; }
export function toggleUiLanguage(): UiLanguage {
  language = language === "en" ? "pt-BR" : "en";
  try { localStorage.setItem(KEY, language); } catch { /* storage may be unavailable */ }
  document.documentElement.lang = language === "pt-BR" ? "pt-BR" : "en";
  window.dispatchEvent(new Event("tryping-language-change"));
  applyTranslations();
  return language;
}
const originalText = new WeakMap<Text, string>();
const lastAppliedText = new WeakMap<Text, string>();
const originalAttrs = new WeakMap<Element, Map<string, string>>();
function translated(value: string): string {
  const key = value.trim();
  if (!key) return value;
  const result = language === "pt-BR" ? translations[key] : key;
  if (!result) return value;
  const start = value.match(/^\s*/)?.[0] ?? "";
  const end = value.match(/\s*$/)?.[0] ?? "";
  return `${start}${result}${end}`;
}
function visit(root: Node): void {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node: Node | null;
  while ((node = walker.nextNode())) {
    const text = node as Text;
    const current = text.nodeValue ?? "";
    const previousApplied = lastAppliedText.get(text);
    const original = originalText.has(text) && current === previousApplied ? (originalText.get(text) ?? current) : current;
    originalText.set(text, original);
    const next = translated(original);
    lastAppliedText.set(text, next);
    if (current !== next) text.nodeValue = next;
  }
  if (root instanceof Element) {
    const attrs = ["placeholder", "aria-label", "title"];
    let saved = originalAttrs.get(root);
    if (!saved) { saved = new Map(); originalAttrs.set(root, saved); }
    for (const attr of attrs) {
      const value = saved.get(attr) ?? root.getAttribute(attr);
      if (value === null) continue;
      saved.set(attr, value);
      const next = translated(value);
      if (root.getAttribute(attr) !== next) root.setAttribute(attr, next);
    }
  }
}
let observer: MutationObserver | undefined;
export function applyTranslations(): void {
  const root = document.getElementById("app");
  if (root) visit(root);
}
export function startLocalization(): void {
  document.documentElement.lang = language === "pt-BR" ? "pt-BR" : "en";
  const root = document.getElementById("app");
  if (!root) return;
  applyTranslations();
  observer?.disconnect();
  observer = new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === "characterData" && record.target instanceof Text) {
        const node = record.target;
        const current = node.nodeValue ?? "";
        const previousApplied = lastAppliedText.get(node);
        const original = originalText.has(node) && current === previousApplied ? (originalText.get(node) ?? current) : current;
        originalText.set(node, original);
        const next = translated(original);
        lastAppliedText.set(node, next);
        if (current !== next) node.nodeValue = next;
      }
      for (const added of record.addedNodes) if (added.nodeType === Node.ELEMENT_NODE) visit(added);
    }
  });
  observer.observe(root, { subtree: true, childList: true, characterData: true });
  window.addEventListener("tryping-language-change", applyTranslations);
}
