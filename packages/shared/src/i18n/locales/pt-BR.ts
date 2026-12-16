export default {
  global: {
    cancel: 'Cancelar',
    close: 'Fechar',
    save: 'Salvar',
    saving: 'Salvando...',
    delete: 'Excluir',
    deleting: 'Excluindo...',
    open: 'Abrir',
    opening: 'Abrindo...',
    done: 'Concluído',
    copy: 'Copiar',
    copied: 'Copiado!',
    copy_failed: 'Não foi possível copiar automaticamente. Selecione o link e copie à mão.',
    project: 'Projeto',
    unexpected_error: 'Erro inesperado.',
    error_saving: 'Erro ao salvar.',
    undo: 'Desfez',
    redo: 'Refez'
  },
  
  header: {
    made_by: 'feito pelo',
    language: 'Idioma',
    guide: 'Guia',
    info_contact: 'Informações e contato',
    about_clic: 'Sobre o CLIC',
    about_desc: 'Esta ferramenta faz parte do <strong>CLIC</strong>, uma iniciativa do Transformative Learning Technologies Lab (TLTL) da Universidade de Columbia.',
    full_access: 'Acesso completo',
    full_access_desc: 'Você está utilizando a ferramenta no modo livre. Caso seja um educador e queira salvar seus projetos na nuvem, criar turmas e acessar nossas sequências didáticas, solicite a sua conta através do nosso e-mail de contato.',
    bugs_suggestions: 'Bugs e sugestões',
    bugs_desc: 'Sua contribuição é muito importante para a evolução contínua deste projeto. Se você encontrou algum erro na ferramenta ou quer nos enviar feedbacks e sugestões de melhoria, não hesite em nos contatar.',
    contact: 'Contato:',
    site: 'Site:',
    version: '{app} {version} · build de {date} ({commit})',
    app_install: 'Instalar app',
    back_home: 'Voltar ao início'
  },

  // Páginas dos guias (docs/), geradas no build por packages/shared/build/appDocs.ts
  docs: {
    open_app: 'Abrir o {app}',
    back_to_app: 'Voltar ao {app}',
    toc: 'Sumário',
    updated: 'Atualizado em {date}',
    section_link: 'Link para esta seção',
    quick_guide: 'Guia rápido',
    full_guide: 'Guia completo',
    print: 'Imprimir ou salvar PDF',
    preparing_print: 'Carregando imagens…'
  },

  runtime: {
    created_with: 'Criado com',
    open_in_editor: 'Abrir no editor',
  },

  auth: {
    login: 'Entrar',
    logout: 'Sair',
    account: 'Conta',
    signed_in_as: 'Conectado como',
    welcome_back: 'Bem-vindo de volta',
    login_prompt: 'Faça login para salvar seus projetos na nuvem.',
    user_or_email: 'Usuário ou e-mail',
    type_user: 'Digite seu usuário',
    password: 'Senha',
    type_password: 'Digite sua senha',
    logging_in: 'Entrando...',
    fill_fields: 'Preencha usuário e senha.',
    invalid_credentials: 'Usuário ou senha incorretos.',
    too_many_attempts: 'Muitas tentativas. Aguarde alguns minutos.',
    blocked_terms: 'Acesso bloqueado. Acesse clic.tltlab.org pelo navegador para aceitar os Termos de Uso.',
    blocked_teacher: 'Acesso bloqueado: procure seu professor para regularizar sua conta.',
    login_error: 'Erro ao fazer login.',
    session_refresh_failed: 'Você entrou, mas não foi possível atualizar a sessão. Baixe seu projeto em arquivo e recarregue a página.'
  },

  file_menu: {
    title: 'Arquivo',
    new_project: 'Novo projeto',
    unsaved_changes: 'Alterações não salvas',
    cloud: 'Nuvem',
    save: 'Salvar',
    save_as: 'Salvar como...',
    open: 'Abrir...',
    delete: 'Excluir...',
    share: 'Compartilhar...',
    publish: 'Publicar',
    local: 'Local',
    import_project: 'Importar projeto',
    export_project: 'Exportar projeto',
    success_save_generic: 'Salvo com sucesso!',
    success_save_project: 'Projeto salvo com sucesso!',
    error_save_project: 'Erro ao salvar projeto.',
    success_load: 'Projeto carregado com sucesso!',
    error_load: 'Erro ao carregar o projeto.',
    success_export: '{itemName} exportado com sucesso!',
    error_export: 'Erro ao exportar {itemName}.'
  },

  modals: {
    delete: {
      title: 'Excluir {itemName}',
      confirm_named: 'Tem certeza de que deseja excluir o {itemName} <strong>"{projectName}"</strong>?',
      confirm_generic: 'Tem certeza de que deseja excluir este {itemName}?',
      warning: 'Esta ação é irreversível e os dados não poderão ser recuperados.',
      btn_confirm: 'Sim, excluir',
      no_selection: 'Nenhum projeto selecionado.',
      success: 'Projeto excluído com sucesso.',
      error: 'Erro ao excluir o projeto.'
    },
    link_expiry: {
      expires_at: 'O link expira em {date}'
    },
    invalid_link: {
      title: 'Link inválido ou expirado',
      description: 'Não foi possível carregar o {itemName} compartilhado. <br> O link pode estar incorreto, ter sido revogado pelo proprietário ou o {itemName} foi excluído.',
      btn_create: 'Entendi, criar novo {itemName}'
    },
    need_save: {
      title: 'Salve o {itemName} primeiro',
      description: 'Para compartilhar ou publicar, seu {itemName} precisa estar salvo na nuvem.',
      btn_save: 'Salvar agora'
    },
    open: {
      title: 'Abrir {itemName}',
      description: 'Selecione um projeto da lista para continuar editando.',
      loading: 'Carregando projetos...',
      empty: 'Você ainda não tem projetos salvos.',
      edited_at: 'Editado em: {date}'
    },
    publish: {
      title_publish: 'Publicar {itemName}',
      title_published: '{itemName} publicado',
      title_paused: 'Publicação pausada',
      status_online: '{itemName} online',
      status_offline: '{itemName} offline',
      version: 'Versão de {date}',
      last_version: 'Última versão: {date}',
      public_link: 'Link público',
      hint_update: 'Se fez alterações, clique em "Atualizar" para salvar e sincronizar.',
      hint_restore: 'Deseja restaurar a versão antiga ou salvar e publicar suas novas alterações?',
      never_published: 'Este {itemName} nunca foi publicado. Publique para gerar um link único de acesso.',
      btn_publish: 'Publicar',
      chip_online: 'Online',
      chip_offline: 'Offline',
      desc_restore: 'Liga o bot como estava antes, sem salvar alterações atuais',
      btn_disable: 'Desativar {itemName}',
      btn_unpublish: 'Despublicar',
      btn_restore: 'Restaurar anterior',
      btn_update: 'Atualizar',
      btn_publish_new: 'Publicar nova versão',
      checking: 'Verificando status...',
      saving_publishing: 'Salvando e publicando...',
      success_new: 'Nova versão publicada!',
      success_published: 'Publicado!',
      restoring: 'Restaurando versão...',
      success_restored: 'Versão anterior restaurada e online!',
      confirm_unpublish_title: 'Despublicar o {itemName}?',
      warning_unpublish: 'O link vai parar de funcionar. Você poderá publicar de novo depois.',
      unpublishing: 'Desativando...',
      success_unpublished: 'Despublicado.'
    },
    save_as: {
      title_new: 'Salvar {itemName}',
      title_copy: 'Salvar como...',
      label_name: 'Nome do {itemName}',
      desc_new: 'Dê um nome para o seu novo {itemName} para salvá-lo.',
      desc_copy: 'Crie uma cópia deste {itemName} com um novo nome.',
      placeholder_new: 'Ex: Meu {itemName}',
      placeholder_copy: 'Ex: {itemName} v2',
      btn_copy: 'Criar cópia',
      error_empty: 'O nome não pode estar vazio.'
    },
    share: {
      title: 'Compartilhar {itemName}',
      status_active: 'Compartilhamento ativo',
      status_inactive: 'Compartilhamento desativado',
      desc_active: 'O link está ativo. Qualquer pessoa com a URL abaixo pode acessar o {itemName}.',
      desc_inactive: 'O link está desativado. Reative para permitir o acesso novamente.',
      empty: 'Nenhum link gerado anteriormente. Gere um link para permitir que outros visualizem este {itemName}.',
      public_link: 'Link público',
      btn_disable: 'Desativar link',
      btn_reactivate: 'Reativar link',
      btn_generate: 'Gerar link',
      checking: 'Verificando...',
      success_generated: 'Link gerado!',
      success_reactivated: 'Link reativado com sucesso!',
      processing: 'Processando...',
      confirm_disable_title: 'Desativar o link?',
      warning_disable: 'O link ficará inacessível. Você poderá reativá-lo depois.',
      disabling: 'Desativando...',
      success_disabled: 'Link desativado.'
    },
    unsaved: {
      title_export: 'ALERTA! Deseja exportar as alterações?',
      title_save: 'ALERTA! Deseja salvar as alterações?',
      desc_export: 'Se você criar um novo projeto sem exportar, todas as alterações recentes serão perdidas permanentemente.',
      desc_discard: 'Se você descartar, todas as alterações recentes serão perdidas permanentemente.',
      btn_discard: 'Descartar',
      btn_export: 'Exportar'
    }
  },

  errors: {
    unknown: 'Algo deu errado. Tente de novo em instantes.',
    network: 'Sem conexão com o servidor. Verifique a internet e tente de novo.',
    not_found: 'Este projeto não existe mais ou foi excluído.',
    forbidden: 'Você não tem permissão para abrir este projeto.',
    not_saved: 'Salve o projeto na nuvem primeiro.',
    name_exists: 'Você já tem um projeto com esse nome. Escolha outro nome.',
    name_too_long: 'O nome está muito longo. Use até 255 letras.',
    too_large: 'O projeto ficou grande demais para salvar. Tente usar imagens menores.',
    corrupted: 'Não foi possível abrir: os dados do projeto estão danificados.',
    invalid_link: 'Este link não é válido. Confira se ele foi copiado inteiro.',
    answer_too_large: 'Sua resposta ficou grande demais. Escreva um texto menor.',
    upload: 'Não foi possível enviar a imagem. Tente de novo.',
    request: 'Algo deu errado ao enviar os dados. Recarregue a página e tente de novo.'
  },

  messages: {
    export_asset_error: 'Erro ao processar asset {id} para exportação:',
    missing_project_json: 'Arquivo project.json não encontrado no pacote.',
    invalid_file_format: 'Formato de arquivo inválido ou não reconhecido por motivos de segurança.',
    not_allowed_type: 'Tipo de arquivo não permitido. Detectado: {mime}',
    compression_failed_size: 'O arquivo continua muito grande após compressão ({size}MB).',
    compression_error: 'Erro ao comprimir imagem: {error}',
    file_too_large: 'Arquivo muito grande ({size}MB). O limite é {limit}MB.',
    download_failed: 'Falha no download',
    session_expired: 'Sessão expirada. Faça login novamente para continuar.',
    file_not_in_memory: 'Arquivo não encontrado na memória: {name}',
    upload_failed: 'Upload falhou: {error}',
    save_image_error: 'Erro ao salvar imagem {name}: {error}',
    preview_load_error: 'Erro ao carregar preview. Verifique as permissões.',
    student_project: 'Projeto do aluno',
    share_load_error: 'Erro ao carregar compartilhamento',
    form_load_error: 'Erro ao carregar formulário',
    submit_response_error: 'Erro ao enviar resposta',
    fetch_responses_error: 'Erro ao buscar respostas',
    preview_denied: 'Acesso negado ou falha ao carregar projeto.',
  },
  
  replay: {
    title: 'Replay de sessões',
    limit_reached: 'Muitos resultados: só as sessões mais recentes estão sendo exibidas.',
    sessions: {
      start_date: 'Data inicial (UTC)',
      end_date: 'Data final (UTC)',
      utc_hint: 'As datas da busca estão em UTC (3 horas à frente do horário de Brasília). Os horários da tabela aparecem no fuso do seu computador.',
      search: 'Buscar sessões',
      searching: 'Buscando...',
      student: 'Aluno',
      login: 'Usuário',
      started: 'Início',
      duration: 'Duração',
      events: 'Eventos',
      watch: 'Assistir',
      opening: 'Abrindo...',
      empty: 'Nenhuma sessão encontrada.',
      under_a_minute: 'menos de 1 min',
      minutes: '{n} min'
    },
    player: {
      back: 'Voltar',
      play: 'Reproduzir',
      pause: 'Pausar',
      restart: 'Recomeçar',
      time: 'Tempo da sessão',
      speed: 'Velocidade',
      speed_option: '{n}x'
    },
    feed: {
      title: 'Linha do tempo',
      count: '{n} eventos',
      empty: 'Nenhum evento nesta sessão.'
    }
  },

  chatbot: {
    editor: {
      new_block: 'Novo bloco',
      delete_block: 'Excluir bloco',
      duplicate_block: 'Duplicar bloco',
      copy_block: 'Copiar bloco',
      paste_block: 'Colar bloco',
      block_copied: 'Bloco copiado. Para colar aqui ou em outro projeto, use "Colar bloco" ou Ctrl+V.',
      input_handle: 'Ponto de entrada',
      output_handle: 'Ponto de saída',
      write_text: 'Escreva o texto aqui',
      no_content: 'Sem conteúdo',
      no_link: 'sem link',
      no_image: 'Nenhuma imagem definida',
      connect_label: "Conectar '{label}'",
      connect_condition: 'Conectar condição',
      connecting: 'Conectando...',
      connect_hint: 'Clique ou toque no ponto de entrada (vermelho) do bloco de destino',
      delete_connection: 'Apagar conexão',
      delete_connection_hint: 'Pressione <kbd>Delete</kbd> ou <kbd>Backspace</kbd> para remover esta conexão',
      tabs: {
        block: 'Bloco',
        variables: 'Variáveis',
        appearance: 'Aparência',
        preview: 'Preview'
      },
      context_menu: {
        paste: 'Colar bloco',
        duplicate: 'Duplicar',
        copy: 'Copiar',
        delete: 'Deletar',
        no_actions: 'Sem ações disponíveis'
      },
      add_node: 'Adicionar bloco',
      undo_action: 'Desfazer: {action} (Ctrl+Z)',
      undo_none: 'Nada para desfazer',
      redo_action: 'Refazer: {action} (Ctrl+Shift+Z)',
      redo_none: 'Nada para refazer',
      zoom_in: 'Aproximar',
      zoom_out: 'Afastar',
      fit_view: 'Ajustar à tela (ver todos os blocos)',
      minimap_show: 'Mostrar mapa',
      minimap_hide: 'Esconder mapa',
      minimap_label: 'Mapa do fluxo',
      back: 'Voltar',
      click_to_edit: 'Clique para editar',
      start_hint: 'O bate-papo começará por aqui! Ligue este bloco à sua primeira mensagem.',
      configure_in_sidebar: 'Configure na barra lateral',
      answer_not_saved: 'A resposta não está sendo salva em nenhuma variável',
      add_connected_block: 'Criar bloco aqui',
      answer_saved_in: 'A resposta será salva em {variable}',
      edge_color: 'Cor da conexão',
      colors: 'Cores',
      rich_text: {
        bold: 'Negrito',
        italic: 'Itálico',
        heading: 'Título',
        bullet_list: 'Lista com marcadores',
        ordered_list: 'Lista numerada',
        quote: 'Citação',
        code: 'Código',
        link: 'Link',
        link_placeholder: 'Endereço, ex.: www.site.com.br',
        link_apply: 'Aplicar',
        link_remove: 'Remover link',
        link_invalid: 'Endereço inválido. Use algo como www.site.com.br',
        emoji: 'Emoji',
        insert_variable: 'Inserir variável',
        add_variable: 'Adicionar variável',
        confirm: 'OK'
      },
      page_title: 'Novelo: editor de chatbot',
      block_tab_empty: 'Clique em um bloco no canvas para editar o que ele faz.',
      block_tab_hint: 'Para criar um bloco, use "Adicionar bloco" no canto do canvas.',
      variable_prefix: 'variável',
      delay_unit_short: 's',
      test_from_here: 'Testar a partir daqui',
      test: {
        button: 'Testar',
        title: 'Testar conversa',
        variables: 'Variáveis',
        empty_value: 'vazio',
        toggle_variables: 'Mostrar ou esconder as variáveis',
        linked_preview: 'O chatbot ligado abriria aqui. Ele só abre no chatbot publicado.',
        open_linked_tab: 'Abrir o chatbot publicado em outra aba',
        from_block: 'Testando a partir de: {block}',
        from_start: 'Testar do início'
      }
    },
    blocks: {
      start: 'Início',
      message: 'Mensagem',
      openQuestion: 'Pergunta aberta',
      choiceQuestion: 'Múltipla escolha',
      chatbotLinks: 'Abrir outro chatbot',
      condition: 'Condicional',
      setVariable: 'Definir variável',
      math: 'Operação matemática',
      image: 'Imagem',
      end: 'Fim da conversa',
      default_content: {
        message: 'Olá! Bem-vindo ao Novelo.',
        openQuestion: 'Qual é o seu nome?',
        choiceQuestion: 'Escolha uma opção:',
        chatbotLinks: 'Qual chatbot você quer visitar?',
        condition: 'Verificando condição...',
        setVariable: 'Definindo variável...',
        math: 'Operação matemática',
        image: 'Imagem',
        end: 'Obrigado por usar o Novelo!'
      }
    },
    properties: {
      empty_state: 'Selecione um bloco para editar suas propriedades',
      block_type: 'Tipo de bloco',
      label_message: 'Mensagem',
      label_question: 'Pergunta',
      label_final_message: 'Mensagem final',
      variable_name: 'Nome da variável',
      variable_select: 'Selecione uma variável',
      new_variable_option: '+ Nova variável…',
      create_variable: 'Criar',
      value: 'Valor',
      value_placeholder: 'Digite o valor...',
      variable: 'Variável',
      operation: 'Operação',
      math_placeholder: "Digite um número ou {'{{'}variavel{'}}'}",
      math_ops: {
        sum: 'Somar',
        sub: 'Subtrair',
        mult: 'Multiplicar',
        div: 'Dividir'
      },
      save_answer_var: 'Salvar resposta em variável',
      save_answer_none: 'Não salvar',
      choices_label: 'Opções de resposta',
      choice_placeholder: 'Texto da opção',
      delete_choice: 'Remover opção',
      add_choice: 'Adicionar opção',
      new_choice: 'Nova opção',
      conditions_label: 'Condições',
      delete_condition: 'Remover condição',
      add_condition: 'Adicionar condição',
      image_source: 'Fonte da imagem',
      image_url_tab: 'Link (URL)',
      image_upload_tab: 'Upload',
      image_url_placeholder: 'https://exemplo.com/foto.jpg',
      image_upload_btn: 'Carregar imagem',
      image_upload_empty: 'Nenhum arquivo',
      image_upload_success: 'Arquivo carregado',
      image_preview: 'Pré-visualização:',
      delete_image: 'Remover imagem',
      image_upload_replace: 'Substituir',
      image_upload_processing: 'Processando...',
      image_upload_compressing: 'Comprimindo...',
      hints: {
        variables: 'Use &#123;&#123;variavel&#125;&#125; para inserir valores de variáveis<br/><strong>Aviso:</strong> Evite formatar apenas "metade" da variável.',
        variables_other: 'Use &#123;&#123;variavel&#125;&#125; para usar valores de outras variáveis',
        math_target_var: 'Variável que receberá o resultado da operação',
        math_value: 'Use um número fixo ou &#123;&#123;variavel&#125;&#125; para usar valor de outra variável',
        image_url: 'Cole o link direto de uma imagem na internet.',
        image_upload: 'A imagem será salva junto com o projeto.'
      },
      bubble_text: 'Texto do balão',
      default_choice: 'Opção {n}',
      rules_label: 'Regras',
      rule_n: 'Regra {n}',
      add_rule: 'Adicionar regra',
      delete_rule: 'Remover regra',
      logic_and: 'e',
      logic_or: 'ou',
      else: 'Senão',
      else_hint: 'Se nenhum caminho acima der certo, a conversa segue por aqui.',
      set_variable_target: 'Qual variável deseja alterar?',
      new_value: 'Novo valor:',
      math_target: 'Qual variável numérica calcular?',
      match_label: 'Seguir esta rota se',
      match_all: 'todas as condições forem verdadeiras',
      match_any: 'qualquer condição for verdadeira',
      value_literal: 'Valor fixo',
      operators: {
        eq: 'é igual a',
        neq: 'é diferente de',
        gt: 'é maior que',
        lt: 'é menor que',
        gte: 'é maior ou igual a',
        lte: 'é menor ou igual a'
      },
      value_use_literal: 'Digitar um valor',
      value_use_variable: 'Usar o valor de uma variável',
      operator: 'Comparação',
      match_toggle_hint: 'Clique para trocar entre "e" (todas precisam dar certo) e "ou" (basta uma)',
      delete_path: 'Remover caminho',
      add_path: 'Adicionar caminho',
      path_n: 'Caminho {n}',
      section_new_value: 'Novo valor',
      section_target: 'Qual variável mudar',
      section_choices: 'Botões de resposta',
      section_chatbot_links: 'Chatbots para visitar',
      chatbot_link: 'Link do chatbot publicado',
      chatbot_link_placeholder: 'Cole aqui o link de um chatbot publicado',
      chatbot_link_invalid: 'Cole o link de um chatbot publicado',
      chatbot_link_not_found: 'Chatbot não encontrado (talvez tenha sido despublicado)',
      chatbot_link_check: 'Conferir de novo',
      chatbot_link_continue_hint: '"Continuar" segue pela saída do bloco',
      section_answer: 'Onde guardar a resposta',
      delay_hint: 'A conversa espera esse tempo antes de mostrar o próximo balão.',
      section_delay: 'Esperar antes da próxima',
      add_short: 'Adicionar',
      section_image: 'Imagem',
      section_text: 'Texto da conversa',
      value_random: 'Sorteio',
      random_options: 'Opções do sorteio:',
      random_option_placeholder: 'Opção {n}',
      add_random_option: 'Adicionar opção',
      remove_random_option: 'Remover opção',
      random_hint: 'Cada vez que a conversa passar por este bloco, uma das opções é sorteada.',
      delay_label: 'Esperar antes da próxima mensagem',
      delay_unit: 'segundos',
      add_emoji: 'Adicionar emoji',
      add_image: 'Adicionar imagem',
      remove_media: 'Remover emoji/imagem',
      media_label: 'Mídia',
      media_upload: 'Enviar arquivo',
      media_url: 'Link (URL)',
      media_choose_file: 'Escolher imagem ou GIF',
      media_url_placeholder: 'https://...',
      media_url_invalid: 'Link inválido. Use um endereço que comece com http:// ou https://',
      media_before: 'Antes do texto',
      media_after: 'Depois do texto',
      media_remove: 'Remover mídia',
      media_broken: 'Não foi possível carregar a imagem',
      media_unsupported: 'Mídia ainda não suportada nesta versão'
    },
    appearance: {
      title: 'Título do chatbot',
      title_placeholder: 'Ex.: Dona Coruja',
      avatar: 'Avatar',
      welcome_title: 'Título da tela inicial',
      section_identity: 'Título e avatar',
      section_text: 'Letra',
      theme: 'Tema',
      themes: {
        classic: 'Clássico',
        ocean: 'Oceano',
        forest: 'Floresta',
        sunset: 'Pôr do sol',
        cotton_candy: 'Algodão-doce',
        notebook: 'Caderno',
        night: 'Noite',
        space: 'Espaço',
        high_contrast: 'Alto contraste'
      },
      font: 'Fonte',
      fonts: {
        system: 'Padrão',
        andika: 'Andika',
        nunito: 'Nunito',
        atkinson: 'Atkinson',
        comic: 'Comic Neue'
      },
      font_sample: 'Olá, tudo bem?',
      font_size: 'Tamanho da letra',
      font_sizes: {
        small: 'Pequena',
        medium: 'Média',
        large: 'Grande'
      }
    },
    variables: {
      default_hint: 'Valor que a variável tem no começo da conversa.',
      usages_hint: 'Clique para destacar esses blocos no canvas',
      unused: 'Ainda não usada',
      usages: 'Usada em {n} bloco | Usada em {n} blocos',
      show_details: 'Mostrar detalhes',
      what_is: 'Variáveis guardam informações durante a conversa, como o nome de quem está conversando.',
      section_list: 'Suas variáveis',
      section_create: 'Criar variável',
      title_new: 'Nova variável',
      title_list: 'Variáveis criadas',
      name_placeholder: 'nome_da_variavel',
      type_text: 'Texto',
      type_number: 'Número',
      empty_state: 'Nenhuma variável criada ainda',
      remove_title: 'Remover variável',
      value_placeholder: 'Valor atual',
      error_empty: 'Digite um nome para a variável',
      error_exists: 'Já existe uma variável com este nome',
      error_invalid: 'Nome inválido. Use apenas letras, números e underscore. Não pode começar com número.',
      confirm_delete: 'Deseja remover a variável "{name}"?',
      used_in: 'Usada em {n} bloco. Excluir mesmo assim? | Usada em {n} blocos. Excluir mesmo assim?',
      default_value: 'Valor inicial',
      default_empty: '(vazio)'
    },
    runtime: {
      errors: {
        BLOCK_NOT_FOUND: 'Erro de fluxo: bloco não encontrado.',
        IMAGE_NOT_DEFINED: 'Erro: imagem não definida.',
        INVALID_FLOW: 'Erro de fluxo.',
        INVALID_NEXT_BLOCK: 'Erro de fluxo: bloco de destino não encontrado.',
        NO_CHOICE_TARGET: 'Erro: escolha sem destino definido.',
        NO_CHOICES: 'Erro: pergunta sem opções de escolha.',
        NO_CONDITION_MATCH: 'Nenhuma condição satisfeita.',
        NO_START_BLOCK: 'Bloco de início não encontrado.',
        START_NO_NEXT: 'Início sem conexão de saída.',
        UNSUPPORTED_BLOCK_TYPE: 'Tipo de bloco não suportado.',
        LOOP_LIMIT: 'O fluxo entrou em repetição sem fim e foi interrompido.'
      },
      preview: {
        title: 'Teste seu chatbot',
        desc: 'Clique em "Iniciar" para conversar com seu chatbot e testar o fluxo criado.',
        btn_start: 'Iniciar teste'
      },
      player: {
        title: 'Iniciar conversa',
        desc: 'Aperte em Iniciar para começar.',
        btn_start: 'Iniciar'
      },
      chat: {
        continue: 'Continuar',
        back: 'Voltar',
        conversation: 'Conversa',
        ended: 'Fim da conversa',
        placeholder: 'Digite sua resposta...',
        send: 'Enviar',
        restart: 'Recomeçar',
        typing: 'Digitando…'
      },
      toolbar: {
        start: 'Iniciar',
        restart: 'Reiniciar',
        stop: 'Parar',
        expand: 'Expandir tela cheia',
        collapse: 'Sair da tela cheia'
      },
      linked: {
        unavailable: 'Este chatbot não está disponível.'
      },
      status: {
        loading: 'Carregando chatbot...',
        unavailable: 'Chatbot indisponível.',
        chat_title: 'Chat'
      }
    },
    messages: {
      invalid_project: 'Este arquivo não é um projeto de chatbot válido.',
      unsupported_version: 'Este projeto foi feito em uma versão do Novelo que este editor não reconhece.',
      migrated: 'Este projeto foi convertido da versão anterior do Novelo. Revise e salve para concluir.',
      migrated_review: '{n} bloco precisa de revisão. | {n} blocos precisam de revisão.'
    },
    history: {
      createBlock: 'Criação de bloco',
      updateBlock: 'Atualização de bloco',
      deleteBlock: 'Exclusão de bloco',
      duplicateBlock: 'Duplicação de bloco',
      pasteBlock: 'Colagem de bloco',
      updateBlockPosition: 'Movimentação de bloco',
      addVariable: 'Criação de variável',
      updateVariableValue: 'Atualização de variável',
      removeVariable: 'Exclusão de variável',
      createConnection: 'Criação de conexão',
      deleteConnection: 'Exclusão de conexão',
      updateConnection: 'Ajuste de caminho (linha)',

      renameProject: 'Alteração do título',
      setAppearance: 'Edição da aparência',
      addNode: 'Criação de bloco',
      addConnectedNode: 'Criação de bloco conectado',
      duplicateNode: 'Duplicação de bloco',
      pasteNode: 'Colagem de bloco',
      moveNodes: 'Movimentação de bloco',
      deleteNode: 'Exclusão de bloco',
      setNodeContent: 'Edição de texto',
      setNodeMedia: 'Mídia do bloco',
      setMediaPosition: 'Posição da mídia',
      setMessageDelay: 'Tempo de espera',
      setChoiceMedia: 'Emoji/imagem da opção',
      setVariableDefault: 'Valor inicial de variável',
      connect: 'Criação de conexão',
      disconnect: 'Exclusão de conexão',
      setEdgeColor: 'Cor da conexão',
      addChoice: 'Criação de opção',
      renameChoice: 'Edição de opção',
      removeChoice: 'Exclusão de opção',
      setChoiceLink: 'Link da opção',
      addRule: 'Criação de regra',
      removeRule: 'Exclusão de regra',
      setRuleMatch: 'Alteração de regra',
      addCondition: 'Criação de condição',
      updateCondition: 'Edição de condição',
      removeCondition: 'Exclusão de condição',
      setAnswerVariable: 'Variável da resposta',
      setAssignment: 'Edição de atribuição',
      setMathOperation: 'Edição de operação',
      renameVariable: 'Renomeação de variável',
      deleteVariable: 'Exclusão de variável'
    },
    replay: {
      v1_notice: 'Esta sessão foi gravada na versão 1 do Novelo, que usava outro formato. Só a linha do tempo pode ser mostrada.',
      image_unavailable: 'Imagem não disponível no replay',
      failed_events: 'Alguns eventos não puderam ser aplicados ({n}). A partir deles, o que aparece pode ser diferente do que o aluno via.',
      events: {
        preview_start: 'Começou um teste',
        preview_start_from: 'Começou um teste a partir de um bloco',
        preview_text: 'Respondeu no teste',
        preview_choice: 'Escolheu uma opção no teste',
        preview_link_open: 'Abriu outro chatbot no teste',
        preview_link_back: 'Voltou do outro chatbot',
        preview_stop: 'Encerrou o teste'
      }
    }
  },

  graphBuilder: {
    editor: {
      edit: 'Editar',
      preview: 'Visualizar'
    },
    board: {
      title_placeholder: 'Título do seu projeto...',
      new_category: 'Nova categoria'
    },
    category: {
      form_powered: 'Alimentada por formulário',
      check_answers: 'Verificar novas respostas',
      edit_category: 'Editar categoria',
      new_answers: 'novas respostas',
      importing: 'Importando...',
      import: 'Importar',
      add_item: '+ Adicionar item'
    },
    categoryModal: {
      title_edit: 'Editar categoria',
      title_new: 'Nova categoria',
      label_name: 'Nome',
      placeholder_name: 'Ex: Introdução, Exemplos...',
      label_color: 'Cor',
      color_used: 'Já utilizada',
      color_custom: 'Personalizado:',
      color_click_pick: 'Clique para escolher uma cor',
      color_open_picker: 'Abrir seletor de cores',
      form_use: 'Utilizar formulário nesta categoria',
      form_exists_tooltip: 'Esta categoria já possui um formulário vinculado',
      form_lock_notice: 'Vínculo com formulário ativo. Para remover, exclua a categoria.',
      form_default_question: 'Qual o seu nome?',
      form_question_label: 'Pergunta do formulário',
      form_question_placeholder: 'Ex: Qual seu nome?',
      form_connect_categories: 'Conectar com categorias:',
      link_warning_save: 'Atenção: para gerar o link público, salve a categoria e o projeto na nuvem.',
      link_checking: 'Verificando status do link...',
      link_hint: 'A configuração viaja com o arquivo. Ative o link para começar a receber dados desta turma.',
      link_processing: 'Processando...',
      link_activate: 'Ativar link público',
      link_active_label: 'Link ativo e recebendo respostas',
      link_copy: 'Copiar link',
      link_open_form: 'Abrir formulário',
      link_deactivate: 'Desativar link',
      link_copied: 'Link copiado!',
      create_failed: 'Falha ao criar categoria.',
      server_error: 'Erro ao conectar com o servidor.',
      delete_confirm: 'Excluir a categoria "{name}" e TODOS os seus itens?',
      btn_create: 'Criar'
    },
    contentEditor: {
      editing: 'Editando:',
      hide_preview: 'Esconder pré-visualização',
      show_preview: 'Mostrar pré-visualização',
      cancel_close: 'Cancelar e fechar',
      placeholder: '# Comece a escrever aqui...',
      format_bold: 'Negrito',
      format_italic: 'Itálico',
      format_heading: 'Título',
      format_list: 'Lista',
      format_ordered: 'Numérica',
      format_link: 'Link',
      format_image: 'Imagem',
      format_quote: 'Citação'
    },
    properties: {
      empty_state: 'Selecione um item para editar',
      title: 'Editar item',
      delete_tooltip: 'Excluir item',
      delete_confirm: 'Tem certeza que deseja excluir este item?',
      label_title: 'Título',
      placeholder_title: 'Nome do item',
      label_content: 'Conteúdo',
      help_content: 'O conteúdo é editado em tela cheia para melhor foco.',
      btn_edit_content: 'Editar conteúdo',
      label_connections: 'Conexões',
      hint_connections: 'Nenhum outro item disponível para conectar (crie itens em outras categorias).'
    },
    node: {
      default_title: 'Novo item',
      no_name: 'Sem nome'
    },
    runtime: {
      navigation: {
        index_label: 'Índice',
        global_map: 'Ver mapa global',
        empty_category: '(Vazio)'
      },
      references: {
        title: 'Conexões',
        empty: 'Nenhuma conexão encontrada.',
        unknown_category: 'Desconhecido'
      },
      form: {
        fallback_option: 'Opção',
        error_submit: 'Erro ao enviar resposta.',
        success_title: 'Resposta enviada!',
        success_message: 'Obrigado, {name}. Sua resposta foi registrada no sistema.',
        btn_submit_another: 'Enviar outra resposta',
        survey_title: 'Pesquisa',
        survey_desc: 'Preencha os campos abaixo para participar do mapeamento.',
        default_name_label: 'Qual o seu nome?',
        placeholder_name: 'Digite sua resposta...',
        choose_option: 'Escolha uma opção de: {category}',
        btn_submitting: 'Enviando...',
        btn_submit: 'Enviar resposta'
      },
      reader: {
        empty_project: 'O projeto está vazio.',
        global_map_title: 'Mapa global de conexões',
        global_map_desc: 'Explore o mapa e clique em um item para descobrir mais.',
        connections_label: 'Conexões:',
        level_label: 'Nível',
        level_all: 'Todos',
        btn_collapse: 'Reduzir',
        btn_expand: 'Expandir',
        no_content: 'Sem conteúdo escrito.'
      }
    },
    messages: {
      invalid_token: 'Grafo não encontrado ou link inválido.',
      form_not_found: 'Este formulário não existe ou foi desativado pelo professor.',
      invalid_data: 'O arquivo de dados está corrompido.',
      network_error: 'Erro de conexão. Verifique sua internet.',
      unknown_error: 'Ocorreu um erro desconhecido.',
      loading: 'Carregando...',
      oops: 'Ops!'
    },
    history: {
      updateTitle: 'Alteração do título do grafo',
      saveNodeContent: 'Edição do conteúdo',
      addNode: 'Criação de item',
      deleteNode: 'Exclusão de item',
      updateNode: 'Atualização de item',
      reorderNodesInCategory: 'Reordenação de item',
      addCategory: 'Criação de categoria',
      deleteCategory: 'Exclusão de categoria',
      updateCategory: 'Atualização de categoria',
      reorderCategories: 'Reordenação de categoria',
      addEdge: 'Conexão',
      removeEdge: 'Remoção de conexão',
      updateCategoryFormConfig: 'Configuração de formulário'
    }
  },

  emojiCoder: {
    setup: {
      tutorials: {
        title: 'Como usar a ferramenta',
        desc: 'Aprenda o passo a passo para programar o Caramelo, do básico ao avançado.',
        abs_title: 'Movimentos absolutos',
        abs_desc: 'Aprenda a utilizar os blocos de movimentos absolutos.',
        rel_title: 'Movimentos relativos',
        rel_desc: 'Aprenda a utilizar os blocos de movimentos relativos.'
      },

      sd1: {
        title: 'Crie desenhos com o Caramelo',
        desc: 'Essa trilha segue o planejamento da sequência didática "Crie desenhos com o Caramelo". Para acessar o plano de aula completo, <a href="https://clic.tltlab.org/unidades/612/" target="_blank" style="color: #2563eb; text-decoration: underline;">clique aqui</a>',
        class1_title: 'Movimentos com o Caramelo',
        class1_desc: 'Recrie um desenho seu na caixa de areia usando comandos absolutos e relativos.',
        class2_title: 'Repetindo padrões',
        class2_desc: 'Descubra o desafio da Escada e aprenda a usar o bloco de repetição para economizar comandos.',
        class3_title: 'Criando com o Caramelo',
        class3_desc: 'Crie um desenho autoral livre, misturando comandos absolutos, relativos e repetição.'
      },

      sandboxes: {
        title: 'Crie seus projetos',
        desc: 'Caixas de areia para criar seus projetos livres',
        abs_title: 'Movimentos absolutos',
        abs_desc: 'Crie desenhos livres usando os blocos de movimentos absolutos.',
        rel_title: 'Movimentos relativos',
        rel_desc: 'Crie desenhos livres usando os blocos Avançar, Recuar e Girar.',
        both_title: 'Movimentos absolutos e relativos',
        both_desc: 'Mescle movimentos absolutos e relativos no mesmo projeto.'
      },
      
      grid_fixed: 'Tamanho: 8x8 (fixo)',
      grid_size: 'Tamanho do tabuleiro:',
      grid_small: '6x6 (pequeno)',
      grid_medium: '8x8 (médio)',
      grid_large: '12x12 (grande)',
      grid_max: '16x16 (desafio máximo)',
      start_btn: 'Começar'
    },
    messages: {
      unsaved_confirm: 'Você tem alterações não salvas. Deseja realmente voltar ao início e perder seu progresso?',
      loading_project: 'Carregando projeto...',
      oops: 'Ops!',
      invalid_token: 'Projeto não encontrado ou link inválido.',
      invalid_data: 'O arquivo do projeto está corrompido.',
      network_error: 'Erro de conexão. Verifique sua internet.',
      unknown_error: 'Ocorreu um erro desconhecido.'
    },
    workspace: {
      loaded_title: 'Ambiente de código carregado!',
      active_lib: 'Biblioteca ativa:',
      grid_size: 'Tamanho do grid:',
      placeholder: '(O Blockly e o Canvas serão renderizados aqui)',
      drag_resize: 'Arrastar para redimensionar',
      actor_alt: 'Caramelo'
    },
    blocks: {
      start: 'Quando iniciar',
      paint: 'Pintar',
      move_up: 'Para cima',
      move_down: 'Para baixo',
      move_left: 'Para esquerda',
      move_right: 'Para direita',
      define: 'Definir',
      call: 'Chamar',
      defaultFuncName: 'minha função',
      move_forward: 'Avançar',
      move_backward: 'Recuar',
      turn_left: 'Girar à esquerda',
      turn_right: 'Girar à direita',
      repeat: 'Repita'
    },
    toolbox: {
      start: 'Início',
      movement: 'Movimento',
      movement_absolute: 'Movimento absoluto',
      movement_relative: 'Movimento relativo',
      actions: 'Ações',
      loops: 'Repetição',
      functions: 'Funções'
    },
    player: {
      challenge: 'Desafio {number}',
      activity: 'Atividade {number}',
      go_to_challenge: 'Ir para este desafio',
      need_hint: 'Precisa de uma dica?',
      hint: 'Dica:',
      success: 'Sucesso!',
      finish_tutorial: 'Finalizar tutorial',
      next_challenge: 'Próximo desafio →',
      tutorial_completed: 'Tutorial concluído!',
      tutorial_completed_desc: 'Você completou todos os desafios com excelência. Você já entendeu o Caramelo e está pronto(a) para criar seus próprios projetos livres!',
      save_tip: 'Lembre-se de usar o menu <strong>Arquivo > Salvar</strong> para guardar suas soluções antes de sair!',
      back_home: 'Voltar ao início',
      step: 'Passo',
      waiting_code: 'Aguardando código...',
      speed: 'Velocidade',
      reset_world: 'Reiniciar mundo',
      run_code: 'Executar código',
      resume: 'Continuar execução',
      pause: 'Pausar',
      step_by_step: 'Passo a passo',
      export_image: 'Exportar como imagem',
      editor_mode: 'Modo editor',
      full_screen: 'Tela cheia',
      default_drawing_name: 'desenho'
    },
    tutorials: {
      grade4: {
        c1: {
          title: 'Vá para a direita!',
          desc: 'O Caramelo precisa chegar até o bloco verde. Use o bloco → Direita para mover!',
          tip: 'Cada → Direita avança 1 célula. Quantas vezes você precisa usar para chegar ao verde?',
          success: 'Parabéns! Você moveu o Caramelo até o objetivo!'
        },
        c2: {
          title: 'Pinte uma linha!',
          desc: 'Pinte os 4 blocos da linha. Use Pintar e → Direita.',
          tip: 'Comece pintando onde está, depois vá para direita e pinte de novo!',
          success: 'Muito bem! Você pintou a linha inteira!'
        },
        c3: {
          title: 'Use o Repita!',
          desc: 'Pinte uma linha de 6 blocos, mas desta vez use o bloco Repita para facilitar!',
          tip: 'Coloque Pintar + Direita dentro do Repita. Repita 6 vezes!',
          success: 'Perfeito! O bloco Repita deixou seu código muito mais simples!'
        },
        c4: {
          title: 'Pinte tudo!',
          desc: 'Pinte todos os 12 blocos do grid 4×3 de azul. Use todos os movimentos!',
          tip: 'Pinte linha por linha ou coluna por coluna. Use Repita para facilitar!',
          success: 'Excelente! Você pintou todos os blocos do grid!'
        },
        c5: {
          title: 'Pinte a moldura!',
          desc: 'Pinte apenas as bordas do grid 8×8. Não pinte os blocos do meio!',
          tip: 'Pinte a linha de cima toda, depois as laterais, e por fim a linha de baixo. Use Repita!',
          success: 'Fantástico! Você pintou a moldura perfeita sem pintar nenhum bloco a mais! 🎉'
        }
      },
      grade5: {
        c1: {
          title: 'Chegue ao objetivo!',
          desc: 'O Caramelo precisa chegar até o bloco verde no final da linha. Use o bloco Avançar para avançar!',
          tip: 'Cada Avançar avança 1 passo. Quantos passos até o bloco verde?',
          success: 'Você chegou ao objetivo! Aprendeu a mover o Caramelo com precisão.'
        },
        c2: {
          title: 'Pinte a linha!',
          desc: 'Pinte todos os 8 blocos da linha. Use Pintar e Avançar.',
          tip: 'Pinte a célula atual, avance, pinte a próxima... repita para todos os 8 blocos!',
          success: 'Incrível! Você pintou a linha inteira — mas foi bem trabalhoso, né? Há uma forma melhor...'
        },
        c3: {
          title: 'Use o Repita!',
          desc: 'Pinte a linha novamente — mas desta vez use o bloco Repita.',
          tip: 'Coloque Pintar + Avançar dentro do Repita. Quantas vezes você precisa repetir?',
          success: 'Perfeito! O bloco Repita deixou o código muito menor e mais elegante!'
        },
        c4: {
          title: 'Utilize uma função!',
          desc: 'Utilize a função que pinta uma linha inteira. Chame-a novamente para pintar a segunda linha!',
          tip: 'Navegue até a próxima linha e chame a função de novo.',
          success: 'Excelente! Funções permitem reutilizar código — defina uma vez, use quantas quiser!'
        },
        c5: {
          title: 'Desenhe um quadrado!',
          desc: 'Pinte o perímetro do quadrado marcado na malha.',
          tip: 'Tente: Repita 4 vezes — Repita 2×(Pintar + Avançar), depois Girar à direita.',
          success: 'Fantástico! Você desenhou um quadrado usando código. Você é um(a) programador(a)!'
        },
        c6: {
          title: 'Moldura!',
          desc: 'Pinte apenas as bordas da tela - o perímetro completo.',
          tip: 'Use Repita para cada lado. Depois de pintar um lado, gire para o próximo!',
          success: 'Excelente! Você criou uma moldura perfeita ao redor da tela!'
        },
        c7: {
          title: 'Mude os olhos!',
          desc: 'Mude os 2 blocos pretos para outra cor!',
          tip: 'Navegue até cada olho preto e pinte. Use os comandos para chegar lá!',
          success: 'Perfeito! Você mudou os olhos de preto para outra cor!'
        },
        c8: {
          title: 'Pinte a letra E!',
          desc: 'A letra E está em cinza. Pinte toda a letra com a cor que quiser!',
          tip: 'Navegue por cada linha da letra. Cuidado: pinte APENAS a letra!',
          success: 'Incrível! Você coloriu a letra E completamente!'
        }
      }
    },
    activities: {
      sd1_class1 : {
        a1: {
          title: 'Recrie seu desenho!',
          desc: 'Use comandos absolutos para reproduzir na caixa de areia o desenho que você fez.'
        },
        a2: {
          title: 'Desafie um colega!',
          desc: 'Troque desenhos com um colega e tente recriar o desenho dele usando só comandos relativos: Avançar, Recuar e Girar.'
        }
      },
      sd1_class2 : {
        a1: {
          title: 'Descubra o movimento da Escada!',
          desc: 'Agora é sua vez, quais comandos fazem o Caramelo se mover como se estivesse descendo a escada?'
        },
        a2: {
          title: 'Diminuindo comandos!',
          desc: 'Use blocos de repetição e descubra quantos blocos você consegue diminuir.'
        }
      }
    },
    replay: {
      block: 'Bloco: {type}',
      field_change: "Campo '{name}': {from} → {to}",
      connected: 'Ligado ao bloco: {id}',
      moved: 'Movido para: {position}',
      deleted: 'Blocos: {ids}',
      engine_speed: 'Velocidade: {speed}x',
      structural: 'Carregamento estrutural'
    },
    history: {
      updateConfig: 'Alteração na grade',
    }
  }
};
