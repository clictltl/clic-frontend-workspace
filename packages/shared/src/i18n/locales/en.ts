export default {
  global: {
    cancel: 'Cancel',
    close: 'Close',
    save: 'Save',
    saving: 'Saving...',
    delete: 'Delete',
    deleting: 'Deleting...',
    open: 'Open',
    opening: 'Opening...',
    done: 'Done',
    copy: 'Copy',
    copied: 'Copied!',
    copy_failed: 'Could not copy automatically. Select the link and copy it manually.',
    project: 'Project',
    unexpected_error: 'Unexpected error.',
    error_saving: 'Error saving.',
    undo: 'Undid',
    redo: 'Redid'
  },
  
  header: {
    made_by: 'by',
    language: 'Language',
    guide: 'Guide',
    info_contact: 'Info and contact',
    about_clic: 'About CLIC',
    about_desc: 'This tool is part of <strong>CLIC</strong>, an initiative by the Transformative Learning Technologies Lab (TLTL) at Columbia University.',
    full_access: 'Full access',
    full_access_desc: 'You are using the tool in free mode. If you are an educator and wish to save your projects to the cloud, create classes, and access our teaching sequences, request your account via our contact email.',
    bugs_suggestions: 'Bugs and suggestions',
    bugs_desc: 'Your contribution is very important to the continuous evolution of this project. If you found any errors in the tool or want to send us feedback and improvement suggestions, do not hesitate to contact us.',
    contact: 'Contact:',
    site: 'Website:',
    version: '{app} {version} · built {date} ({commit})',
    app_install: 'Install app',
    back_home: 'Back to home'
  },

  // Guide pages (docs/), generated at build time by packages/shared/build/appDocs.ts
  docs: {
    open_app: 'Open {app}',
    back_to_app: 'Back to {app}',
    toc: 'Contents',
    updated: 'Updated on {date}',
    section_link: 'Link to this section',
    quick_guide: 'Quick guide',
    full_guide: 'Full guide',
    print: 'Print or save as PDF',
    preparing_print: 'Loading images…'
  },

  runtime: {
    created_with: 'Created with',
    open_in_editor: 'Open in editor',
  },

  auth: {
    login: 'Log in',
    logout: 'Log out',
    account: 'Account',
    signed_in_as: 'Signed in as',
    welcome_back: 'Welcome back',
    login_prompt: 'Log in to save your projects to the cloud.',
    user_or_email: 'Username or email',
    type_user: 'Enter your username',
    password: 'Password',
    type_password: 'Enter your password',
    logging_in: 'Logging in...',
    fill_fields: 'Please fill in username and password.',
    invalid_credentials: 'Incorrect username or password.',
    too_many_attempts: 'Too many attempts. Please wait a few minutes.',
    blocked_terms: 'Access blocked. Go to clic.tltlab.org on your browser to accept the Terms of Use.',
    blocked_teacher: 'Access blocked: please contact your teacher to regularize your account.',
    login_error: 'Error logging in.',
    session_refresh_failed: 'You are logged in, but the session could not be updated. Download your project as a file and reload the page.'
  },

  file_menu: {
    title: 'File',
    new_project: 'New project',
    unsaved_changes: 'Unsaved changes',
    cloud: 'Cloud',
    save: 'Save',
    save_as: 'Save as...',
    open: 'Open...',
    delete: 'Delete...',
    share: 'Share...',
    publish: 'Publish',
    local: 'Local',
    import_project: 'Import project',
    export_project: 'Export project',
    success_save_generic: 'Saved successfully!',
    success_save_project: 'Project saved successfully!',
    error_save_project: 'Error saving project.',
    success_load: 'Project loaded successfully!',
    error_load: 'Error loading project.',
    success_export: '{itemName} exported successfully!',
    error_export: 'Error exporting {itemName}.'
  },

  modals: {
    delete: {
      title: 'Delete {itemName}',
      confirm_named: 'Are you sure you want to delete the {itemName} <strong>"{projectName}"</strong>?',
      confirm_generic: 'Are you sure you want to delete this {itemName}?',
      warning: 'This action is irreversible and data cannot be recovered.',
      btn_confirm: 'Yes, delete',
      no_selection: 'No project selected.',
      success: 'Project deleted successfully.',
      error: 'Error deleting project.'
    },
    link_expiry: {
      expires_at: 'This link expires on {date}'
    },
    invalid_link: {
      title: 'Invalid or expired link',
      description: 'Could not load the shared {itemName}. <br> The link might be incorrect, revoked by the owner, or the {itemName} was deleted.',
      btn_create: 'Got it, create new {itemName}'
    },
    need_save: {
      title: 'Save the {itemName} first',
      description: 'To share or publish, your {itemName} needs to be saved to the cloud.',
      btn_save: 'Save now'
    },
    open: {
      title: 'Open {itemName}',
      description: 'Select a project from the list to continue editing.',
      loading: 'Loading projects...',
      empty: 'You have no saved projects yet.',
      edited_at: 'Edited at: {date}'
    },
    publish: {
      title_publish: 'Publish {itemName}',
      title_published: '{itemName} published',
      title_paused: 'Publishing paused',
      status_online: '{itemName} online',
      status_offline: '{itemName} offline',
      version: 'Version from {date}',
      last_version: 'Latest version: {date}',
      public_link: 'Public link',
      hint_update: 'If you made changes, click "Update" to save and sync.',
      hint_restore: 'Do you want to restore the old version or save and publish your new changes?',
      never_published: 'This {itemName} has never been published. Publish it to generate a unique access link.',
      desc_restore: 'Turns the bot back on as it was, without saving current changes',
      btn_publish: 'Publish',
      chip_online: 'Online',
      chip_offline: 'Offline',
      btn_disable: 'Disable {itemName}',
      btn_unpublish: 'Unpublish',
      btn_restore: 'Restore previous',
      btn_update: 'Update',
      btn_publish_new: 'Publish new version',
      checking: 'Checking status...',
      saving_publishing: 'Saving and publishing...',
      success_new: 'New version published!',
      success_published: 'Published!',
      restoring: 'Restoring version...',
      success_restored: 'Previous version restored and online!',
      confirm_unpublish_title: 'Unpublish the {itemName}?',
      warning_unpublish: 'The link will stop working. You can publish again later.',
      unpublishing: 'Disabling...',
      success_unpublished: 'Unpublished.'
    },
    save_as: {
      title_new: 'Save {itemName}',
      title_copy: 'Save as...',
      label_name: '{itemName} Name',
      desc_new: 'Give a name to your new {itemName} to save it.',
      desc_copy: 'Create a copy of this {itemName} with a new name.',
      placeholder_new: 'E.g.: My {itemName}',
      placeholder_copy: 'E.g.: {itemName} v2',
      btn_copy: 'Create copy',
      error_empty: 'Name cannot be empty.'
    },
    share: {
      title: 'Share {itemName}',
      status_active: 'Sharing active',
      status_inactive: 'Sharing disabled',
      desc_active: 'The link is active. Anyone with the URL below can access the {itemName}.',
      desc_inactive: 'The link is disabled. Reactivate to allow access again.',
      empty: 'No link generated previously. Generate a link to let others view this {itemName}.',
      public_link: 'Public link',
      btn_disable: 'Disable link',
      btn_reactivate: 'Reactivate link',
      btn_generate: 'Generate link',
      checking: 'Checking...',
      success_generated: 'Link generated!',
      success_reactivated: 'Link reactivated successfully!',
      processing: 'Processing...',
      confirm_disable_title: 'Disable the link?',
      warning_disable: 'The link will become inaccessible. You can reactivate it later.',
      disabling: 'Disabling...',
      success_disabled: 'Link disabled.'
    },
    unsaved: {
      title_export: 'WARNING! Do you want to export changes?',
      title_save: 'WARNING! Do you want to save changes?',
      desc_export: 'If you create a new project without exporting, all recent changes will be permanently lost.',
      desc_discard: 'If you discard, all recent changes will be permanently lost.',
      btn_discard: 'Discard',
      btn_export: 'Export'
    }
  },

  errors: {
    unknown: 'Something went wrong. Please try again in a moment.',
    network: 'No connection to the server. Check your internet and try again.',
    not_found: 'This project no longer exists or was deleted.',
    forbidden: 'You do not have permission to open this project.',
    not_saved: 'Save the project to the cloud first.',
    name_exists: 'You already have a project with this name. Choose another name.',
    name_too_long: 'The name is too long. Use up to 255 characters.',
    too_large: 'The project is too large to save. Try using smaller images.',
    corrupted: 'Could not open: the project data is damaged.',
    invalid_link: 'This link is not valid. Check that it was copied in full.',
    answer_too_large: 'Your answer is too long. Write a shorter text.',
    upload: 'Could not upload the image. Please try again.',
    request: 'Something went wrong while sending the data. Reload the page and try again.'
  },

  messages: {
    export_asset_error: 'Error processing asset {id} for export:',
    missing_project_json: 'project.json file not found in the package.',
    invalid_file_format: 'Invalid or unrecognized file format for security reasons.',
    not_allowed_type: 'File type not allowed. Detected: {mime}',
    compression_failed_size: 'File is still too large after compression ({size}MB).',
    compression_error: 'Error compressing image: {error}',
    file_too_large: 'File too large ({size}MB). The limit is {limit}MB.',
    download_failed: 'Download failed',
    session_expired: 'Session expired. Please log in again to continue.',
    file_not_in_memory: 'File not found in memory: {name}',
    upload_failed: 'Upload failed: {error}',
    save_image_error: 'Error saving image {name}: {error}',
    preview_load_error: 'Error loading preview. Check permissions.',
    student_project: 'Student project',
    share_load_error: 'Error loading share',
    form_load_error: 'Error loading form',
    submit_response_error: 'Error submitting response',
    fetch_responses_error: 'Error fetching responses',
    preview_denied: 'Access denied or failed to load project.',
  },
  
  replay: {
    title: 'Session replay',
    limit_reached: 'Too many results: only the most recent sessions are shown.',
    sessions: {
      start_date: 'Start date (UTC)',
      end_date: 'End date (UTC)',
      utc_hint: 'Search dates are in UTC. Times in the table are shown in your computer\'s time zone.',
      search: 'Search sessions',
      searching: 'Searching...',
      student: 'Student',
      login: 'Username',
      started: 'Start',
      duration: 'Duration',
      events: 'Events',
      watch: 'Watch',
      opening: 'Opening...',
      empty: 'No sessions found.',
      under_a_minute: 'under 1 min',
      minutes: '{n} min'
    },
    player: {
      back: 'Back',
      play: 'Play',
      pause: 'Pause',
      restart: 'Restart',
      time: 'Session time',
      speed: 'Speed',
      speed_option: '{n}x'
    },
    feed: {
      title: 'Timeline',
      count: '{n} events',
      empty: 'No events in this session.'
    }
  },

  chatbot: {
    editor: {
      new_block: 'New block',
      delete_block: 'Delete block',
      duplicate_block: 'Duplicate block',
      copy_block: 'Copy block',
      paste_block: 'Paste block',
      block_copied: 'Block copied. To paste it here or in another project, use "Paste block" or Ctrl+V.',
      input_handle: 'Input handle',
      output_handle: 'Output handle',
      write_text: 'Write the text here',
      no_content: 'No content',
      no_link: 'no link',
      no_image: 'No image defined',
      connect_label: "Connect '{label}'",
      connect_condition: 'Connect condition',
      connecting: 'Connecting...',
      connect_hint: 'Click or tap on the input handle (red) of the destination block',
      delete_connection: 'Delete connection',
      delete_connection_hint: 'Press <kbd>Delete</kbd> or <kbd>Backspace</kbd> to remove this connection',
      tabs: {
        block: 'Block',
        variables: 'Variables',
        appearance: 'Appearance',
        preview: 'Preview'
      },
      context_menu: {
        paste: 'Paste block',
        duplicate: 'Duplicate',
        copy: 'Copy',
        delete: 'Delete',
        no_actions: 'No actions available'
      },
      add_node: 'Add block',
      undo_action: 'Undo: {action} (Ctrl+Z)',
      undo_none: 'Nothing to undo',
      redo_action: 'Redo: {action} (Ctrl+Shift+Z)',
      redo_none: 'Nothing to redo',
      zoom_in: 'Zoom in',
      zoom_out: 'Zoom out',
      fit_view: 'Fit to screen (show all blocks)',
      minimap_show: 'Show map',
      minimap_hide: 'Hide map',
      minimap_label: 'Flow map',
      back: 'Back',
      click_to_edit: 'Click to edit',
      start_hint: 'The chat will start here! Connect this block to your first message.',
      configure_in_sidebar: 'Configure in the sidebar',
      answer_not_saved: 'The answer is not being saved in any variable',
      add_connected_block: 'Create block here',
      answer_saved_in: 'The answer will be saved in {variable}',
      edge_color: 'Connection color',
      colors: 'Colors',
      rich_text: {
        bold: 'Bold',
        italic: 'Italic',
        heading: 'Heading',
        bullet_list: 'Bulleted list',
        ordered_list: 'Numbered list',
        quote: 'Quote',
        code: 'Code',
        link: 'Link',
        link_placeholder: 'Address, e.g. www.site.com',
        link_apply: 'Apply',
        link_remove: 'Remove link',
        link_invalid: 'Invalid address. Try something like www.site.com',
        emoji: 'Emoji',
        insert_variable: 'Insert variable',
        add_variable: 'Add variable',
        confirm: 'OK'
      },
      page_title: 'Novelo: chatbot editor',
      block_tab_empty: 'Click a block on the canvas to edit what it does.',
      block_tab_hint: 'To create a block, use "Add block" in the corner of the canvas.',
      variable_prefix: 'variable',
      delay_unit_short: 's',
      test_from_here: 'Test from here',
      test: {
        button: 'Test',
        title: 'Test conversation',
        variables: 'Variables',
        empty_value: 'empty',
        toggle_variables: 'Show or hide the variables',
        linked_preview: 'The linked chatbot would open here. It only opens in the published chatbot.',
        open_linked_tab: 'Open the published chatbot in another tab',
        from_block: 'Testing from: {block}',
        from_start: 'Test from the start'
      }
    },
    blocks: {
      start: 'Start',
      message: 'Message',
      openQuestion: 'Open question',
      choiceQuestion: 'Multiple choice',
      chatbotLinks: 'Open another chatbot',
      condition: 'Conditional',
      setVariable: 'Set variable',
      math: 'Math operation',
      image: 'Image',
      end: 'End conversation',
      default_content: {
        message: 'Hello! Welcome to the Novelo.',
        openQuestion: 'What is your name?',
        choiceQuestion: 'Choose an option:',
        chatbotLinks: 'Which chatbot do you want to visit?',
        condition: 'Checking condition...',
        setVariable: 'Setting variable...',
        math: 'Math operation',
        image: 'Image',
        end: 'Thank you for using the Novelo!'
      }
    },
    properties: {
      empty_state: 'Select a block to edit its properties',
      block_type: 'Block type',
      label_message: 'Message',
      label_question: 'Question',
      label_final_message: 'Final message',
      variable_name: 'Variable name',
      variable_select: 'Select a variable',
      new_variable_option: '+ New variable…',
      create_variable: 'Create',
      value: 'Value',
      value_placeholder: 'Enter value...',
      variable: 'Variable',
      operation: 'Operation',
      math_placeholder: "Enter a number or {'{{'}variable{'}}'}",
      math_ops: {
        sum: 'Add',
        sub: 'Subtract',
        mult: 'Multiply',
        div: 'Divide'
      },
      save_answer_var: 'Save answer in variable',
      save_answer_none: 'Do not save',
      choices_label: 'Response options',
      choice_placeholder: 'Option text',
      delete_choice: 'Remove option',
      add_choice: 'Add option',
      new_choice: 'New option',
      conditions_label: 'Conditions',
      delete_condition: 'Remove condition',
      add_condition: 'Add condition',
      image_source: 'Image source',
      image_url_tab: 'Link (URL)',
      image_upload_tab: 'Upload',
      image_url_placeholder: 'https://example.com/photo.jpg',
      image_upload_btn: 'Upload image',
      image_upload_empty: 'No file',
      image_upload_success: 'File uploaded',
      image_preview: 'Preview:',
      delete_image: 'Remove image',
      image_upload_replace: 'Replace',
      image_upload_processing: 'Processing...',
      image_upload_compressing: 'Compressing...',
      hints: {
        variables: 'Use &#123;&#123;variable&#125;&#125; to insert variable values<br/><strong>Warning:</strong> Avoid formatting only "half" of the variable.',
        variables_other: 'Use &#123;&#123;variable&#125;&#125; to use values from other variables',
        math_target_var: 'Variable that will receive the operation result',
        math_value: 'Use a fixed number or &#123;&#123;variable&#125;&#125; to use another variable\'s value',
        image_url: 'Paste the direct link to an image on the internet.',
        image_upload: 'The image will be saved along with the project.'
      },
      bubble_text: 'Bubble text',
      default_choice: 'Option {n}',
      rules_label: 'Rules',
      rule_n: 'Rule {n}',
      add_rule: 'Add rule',
      delete_rule: 'Remove rule',
      logic_and: 'and',
      logic_or: 'or',
      else: 'Otherwise',
      else_hint: 'If none of the paths above works, the conversation goes this way.',
      set_variable_target: 'Which variable do you want to change?',
      new_value: 'New value:',
      math_target: 'Which numeric variable to calculate?',
      match_label: 'Follow this route if',
      match_all: 'all conditions are true',
      match_any: 'any condition is true',
      value_literal: 'Fixed value',
      operators: {
        eq: 'is equal to',
        neq: 'is not equal to',
        gt: 'is greater than',
        lt: 'is less than',
        gte: 'is greater than or equal to',
        lte: 'is less than or equal to'
      },
      value_use_literal: 'Type a value',
      value_use_variable: 'Use the value of a variable',
      operator: 'Comparison',
      match_toggle_hint: 'Click to switch between "and" (all must work) and "or" (one is enough)',
      delete_path: 'Remove path',
      add_path: 'Add path',
      path_n: 'Path {n}',
      section_new_value: 'New value',
      section_target: 'Which variable to change',
      section_choices: 'Answer buttons',
      section_chatbot_links: 'Chatbots to visit',
      chatbot_link: 'Published chatbot link',
      chatbot_link_placeholder: 'Paste the link of a published chatbot here',
      chatbot_link_invalid: 'Paste the link of a published chatbot',
      chatbot_link_not_found: 'Chatbot not found (it may have been unpublished)',
      chatbot_link_check: 'Check again',
      chatbot_link_continue_hint: '"Continue" follows the block output',
      section_answer: 'Where to keep the answer',
      delay_hint: 'The conversation waits this long before showing the next bubble.',
      section_delay: 'Wait before the next one',
      add_short: 'Add',
      section_image: 'Image',
      section_text: 'Conversation text',
      value_random: 'Random pick',
      random_options: 'Options to pick from:',
      random_option_placeholder: 'Option {n}',
      add_random_option: 'Add option',
      remove_random_option: 'Remove option',
      random_hint: 'Each time the conversation passes through this block, one of the options is picked at random.',
      delay_label: 'Wait before the next message',
      delay_unit: 'seconds',
      add_emoji: 'Add emoji',
      add_image: 'Add image',
      remove_media: 'Remove emoji/image',
      media_label: 'Media',
      media_upload: 'Upload file',
      media_url: 'Link (URL)',
      media_choose_file: 'Choose image or GIF',
      media_url_placeholder: 'https://...',
      media_url_invalid: 'Invalid link. Use an address starting with http:// or https://',
      media_before: 'Before the text',
      media_after: 'After the text',
      media_remove: 'Remove media',
      media_broken: 'Could not load the image',
      media_unsupported: 'Media not supported in this version yet'
    },
    appearance: {
      title: 'Chatbot title',
      title_placeholder: 'E.g.: Mrs. Owl',
      avatar: 'Avatar',
      welcome_title: 'Start screen title',
      section_identity: 'Title and avatar',
      section_text: 'Text',
      theme: 'Theme',
      themes: {
        classic: 'Classic',
        ocean: 'Ocean',
        forest: 'Forest',
        sunset: 'Sunset',
        cotton_candy: 'Cotton candy',
        notebook: 'Notebook',
        night: 'Night',
        space: 'Space',
        high_contrast: 'High contrast'
      },
      font: 'Font',
      fonts: {
        system: 'Default',
        andika: 'Andika',
        nunito: 'Nunito',
        atkinson: 'Atkinson',
        comic: 'Comic Neue'
      },
      font_sample: 'Hi, how are you?',
      font_size: 'Text size',
      font_sizes: {
        small: 'Small',
        medium: 'Medium',
        large: 'Large'
      }
    },
    variables: {
      default_hint: 'The value the variable has when the conversation starts.',
      usages_hint: 'Click to highlight these blocks on the canvas',
      unused: 'Not used yet',
      usages: 'Used in {n} block | Used in {n} blocks',
      show_details: 'Show details',
      what_is: 'Variables keep information during the conversation, like the name of who is chatting.',
      section_list: 'Your variables',
      section_create: 'Create variable',
      title_new: 'New variable',
      title_list: 'Created variables',
      name_placeholder: 'variable_name',
      type_text: 'Text',
      type_number: 'Number',
      empty_state: 'No variables created yet',
      remove_title: 'Remove variable',
      value_placeholder: 'Current value',
      error_empty: 'Enter a name for the variable',
      error_exists: 'A variable with this name already exists',
      error_invalid: 'Invalid name. Use only letters, numbers, and underscore. Cannot start with a number.',
      confirm_delete: 'Do you want to remove the variable "{name}"?',
      used_in: 'Used in {n} block. Delete anyway? | Used in {n} blocks. Delete anyway?',
      default_value: 'Initial value',
      default_empty: '(empty)'
    },
    runtime: {
      errors: {
        BLOCK_NOT_FOUND: 'Flow error: block not found.',
        IMAGE_NOT_DEFINED: 'Error: image not defined.',
        INVALID_FLOW: 'Flow error.',
        INVALID_NEXT_BLOCK: 'Flow error: target block not found.',
        NO_CHOICE_TARGET: 'Error: choice without target defined.',
        NO_CHOICES: 'Error: question without choice options.',
        NO_CONDITION_MATCH: 'No condition matched.',
        NO_START_BLOCK: 'Start block not found.',
        START_NO_NEXT: 'Start block without outgoing connection.',
        UNSUPPORTED_BLOCK_TYPE: 'Unsupported block type.',
        LOOP_LIMIT: 'The flow got stuck in an endless loop and was stopped.'
      },
      preview: {
        title: 'Test your chatbot',
        desc: 'Click "Start" to talk with your chatbot and test the created flow.',
        btn_start: 'Start test'
      },
      player: {
        title: 'Start conversation',
        desc: 'Press Start to begin.',
        btn_start: 'Start'
      },
      chat: {
        continue: 'Continue',
        back: 'Back',
        conversation: 'Conversation',
        ended: 'End of conversation',
        placeholder: 'Type your response...',
        send: 'Send',
        restart: 'Restart',
        typing: 'Typing…'
      },
      toolbar: {
        start: 'Start',
        restart: 'Restart',
        stop: 'Stop',
        expand: 'Expand fullscreen',
        collapse: 'Exit fullscreen'
      },
      linked: {
        unavailable: 'This chatbot is not available.'
      },
      status: {
        loading: 'Loading chatbot...',
        unavailable: 'Chatbot unavailable.',
        chat_title: 'Chat'
      }
    },
    messages: {
      invalid_project: 'This file is not a valid chatbot project.',
      unsupported_version: 'This project was made with a version of Novelo this editor does not recognize.',
      migrated: 'This project was converted from the previous version of Novelo. Review it and save to finish.',
      migrated_review: '{n} block needs review. | {n} blocks need review.'
    },
    history: {
      createBlock: 'Block creation',
      updateBlock: 'Block update',
      deleteBlock: 'Block deletion',
      duplicateBlock: 'Block duplication',
      pasteBlock: 'Block paste',
      updateBlockPosition: 'Block movement',
      addVariable: 'Variable creation',
      updateVariableValue: 'Variable update',
      removeVariable: 'Variable deletion',
      createConnection: 'Connection creation',
      deleteConnection: 'Connection deletion',
      updateConnection: 'Path adjustment (line)',

      renameProject: 'Title change',
      setAppearance: 'Appearance change',
      addNode: 'Block creation',
      addConnectedNode: 'Connected block creation',
      duplicateNode: 'Block duplication',
      pasteNode: 'Block paste',
      moveNodes: 'Block movement',
      deleteNode: 'Block deletion',
      setNodeContent: 'Text edit',
      setNodeMedia: 'Block media',
      setMediaPosition: 'Media position',
      setMessageDelay: 'Wait time',
      setChoiceMedia: 'Option emoji/image',
      setVariableDefault: 'Variable initial value',
      connect: 'Connection creation',
      disconnect: 'Connection deletion',
      setEdgeColor: 'Connection color',
      addChoice: 'Option creation',
      renameChoice: 'Option edit',
      removeChoice: 'Option deletion',
      setChoiceLink: 'Option link',
      addRule: 'Rule creation',
      removeRule: 'Rule deletion',
      setRuleMatch: 'Rule change',
      addCondition: 'Condition creation',
      updateCondition: 'Condition edit',
      removeCondition: 'Condition deletion',
      setAnswerVariable: 'Answer variable',
      setAssignment: 'Assignment edit',
      setMathOperation: 'Operation edit',
      renameVariable: 'Variable rename',
      deleteVariable: 'Variable deletion'
    },
    replay: {
      v1_notice: 'This session was recorded with Novelo version 1, which used another format. Only the timeline can be shown.',
      image_unavailable: 'Image not available in the replay',
      failed_events: 'Some events could not be applied ({n}). From them on, what you see may differ from what the student saw.',
      events: {
        preview_start: 'Started a test',
        preview_start_from: 'Started a test from a block',
        preview_text: 'Answered in the test',
        preview_choice: 'Picked an option in the test',
        preview_link_open: 'Opened another chatbot in the test',
        preview_link_back: 'Came back from the other chatbot',
        preview_stop: 'Ended the test'
      }
    }
  },

  graphBuilder: {
    editor: {
      edit: 'Edit',
      preview: 'Preview'
    },
    board: {
      title_placeholder: 'Your project title...',
      new_category: 'New category'
    },
    category: {
      form_powered: 'Form powered',
      check_answers: 'Check new answers',
      edit_category: 'Edit category',
      new_answers: 'new answers',
      importing: 'Importing...',
      import: 'Import',
      add_item: '+ Add item'
    },
    categoryModal: {
      title_edit: 'Edit category',
      title_new: 'New category',
      label_name: 'Name',
      placeholder_name: 'E.g.: Introduction, Examples...',
      label_color: 'Color',
      color_used: 'Already used',
      color_custom: 'Custom:',
      color_click_pick: 'Click to choose a color',
      color_open_picker: 'Open color picker',
      form_use: 'Use a form in this category',
      form_exists_tooltip: 'This category already has a linked form',
      form_lock_notice: 'Active form link. To remove it, delete the category.',
      form_default_question: 'What is your name?',
      form_question_label: 'Form question',
      form_question_placeholder: 'E.g.: What is your name?',
      form_connect_categories: 'Connect with categories:',
      link_warning_save: 'Warning: to generate the public link, save the category and project to the cloud.',
      link_checking: 'Checking link status...',
      link_hint: 'The configuration travels with the file. Activate the link to start receiving data from this class.',
      link_processing: 'Processing...',
      link_activate: 'Activate public link',
      link_active_label: 'Link active and receiving responses',
      link_copy: 'Copy link',
      link_open_form: 'Open form',
      link_deactivate: 'Deactivate link',
      link_copied: 'Link copied!',
      create_failed: 'Failed to create category.',
      server_error: 'Error connecting to the server.',
      delete_confirm: 'Delete the category "{name}" and ALL its items?',
      btn_create: 'Create'
    },
    contentEditor: {
      editing: 'Editing:',
      hide_preview: 'Hide preview',
      show_preview: 'Show preview',
      cancel_close: 'Cancel and close',
      placeholder: '# Start writing here...',
      format_bold: 'Bold',
      format_italic: 'Italic',
      format_heading: 'Heading',
      format_list: 'Bulleted list',
      format_ordered: 'Numbered list',
      format_link: 'Link',
      format_image: 'Image',
      format_quote: 'Quote'
    },
    properties: {
      empty_state: 'Select an item to edit',
      title: 'Edit item',
      delete_tooltip: 'Delete item',
      delete_confirm: 'Are you sure you want to delete this item?',
      label_title: 'Title',
      placeholder_title: 'Item name',
      label_content: 'Content',
      help_content: 'Content is edited in full screen for better focus.',
      btn_edit_content: 'Edit content',
      label_connections: 'Connections',
      hint_connections: 'No other items available to connect (create items in other categories).'
    },
    node: {
      default_title: 'New item',
      no_name: 'No name'
    },
    runtime: {
      navigation: {
        index_label: 'Index',
        global_map: 'View global map',
        empty_category: '(Empty)'
      },
      references: {
        title: 'Connections',
        empty: 'No connections found.',
        unknown_category: 'Unknown'
      },
      form: {
        fallback_option: 'Option',
        error_submit: 'Error submitting response.',
        success_title: 'Response sent!',
        success_message: 'Thank you, {name}. Your response has been recorded in the system.',
        btn_submit_another: 'Submit another response',
        survey_title: 'Survey',
        survey_desc: 'Fill out the fields below to participate in the mapping.',
        default_name_label: 'What is your name?',
        placeholder_name: 'Type your response...',
        choose_option: 'Choose an option from: {category}',
        btn_submitting: 'Submitting...',
        btn_submit: 'Submit response'
      },
      reader: {
        empty_project: 'The project is empty.',
        global_map_title: 'Global connections map',
        global_map_desc: 'Explore the map and click on an item to discover more.',
        connections_label: 'Connections:',
        level_label: 'Level',
        level_all: 'All',
        btn_collapse: 'Collapse',
        btn_expand: 'Expand',
        no_content: 'No content written.'
      }
    },
    messages: {
      invalid_token: 'Graph not found or invalid link.',
      form_not_found: 'This form does not exist or has been disabled by the teacher.',
      invalid_data: 'Data file is corrupted.',
      network_error: 'Connection error. Check your internet.',
      unknown_error: 'An unknown error occurred.',
      loading: 'Loading...',
      oops: 'Oops!'
    },
    history: {
      updateTitle: 'Graph title update',
      saveNodeContent: 'Content edit',
      addNode: 'Item creation',
      deleteNode: 'Item deletion',
      updateNode: 'Item update',
      reorderNodesInCategory: 'Item reorder',
      addCategory: 'Category creation',
      deleteCategory: 'Category deletion',
      updateCategory: 'Category update',
      reorderCategories: 'Category reorder',
      addEdge: 'Connection creation',
      removeEdge: 'Connection removal',
      updateCategoryFormConfig: 'Form configuration'
    }
  },

  emojiCoder: {
    setup: {
      tutorials: {
        title: 'How to use the tool',
        desc: 'Learn step by step how to program Caramelo, from basic to advanced.',
        abs_title: 'Absolute movements',
        abs_desc: 'Learn how to use the absolute movement blocks.',
        rel_title: 'Relative movements',
        rel_desc: 'Learn how to use the relative movement blocks.'
      },

      sd1: {
        title: 'Create drawings with Caramelo',
        desc: 'This track follows the plan of the teaching sequence "Create drawings with Caramelo". To access the complete lesson plan, <a href="https://clic.tltlab.org/unidades/612/" target="_blank" style="color: #2563eb; text-decoration: underline;">click here</a>',
        class1_title: 'Movements with Caramelo',
        class1_desc: 'Recreate one of your drawings in the sandbox using absolute and relative commands.',
        class2_title: 'Repeating patterns',
        class2_desc: 'Discover the Staircase challenge and learn how to use the repeat block to save on commands.',
        class3_title: 'Creating with Caramelo',
        class3_desc: 'Create your own free drawing, mixing absolute commands, relative commands, and repetition.'
      },

      sandboxes: {
        title: 'Create your projects',
        desc: 'Sandboxes to create your own free projects',
        abs_title: 'Absolute movements',
        abs_desc: 'Create free drawings using the absolute movement blocks.',
        rel_title: 'Relative movements',
        rel_desc: 'Create free drawings using the Move forward, Move backward, and Turn blocks.',
        both_title: 'Absolute and relative movements',
        both_desc: 'Combine absolute and relative movements in the same project.'
      },
      
      grid_fixed: 'Size: 8x8 (fixed)',
      grid_size: 'Board size:',
      grid_small: '6x6 (small)',
      grid_medium: '8x8 (medium)',
      grid_large: '12x12 (large)',
      grid_max: '16x16 (max challenge)',
      start_btn: 'Start'
    },
    messages: {
      unsaved_confirm: 'You have unsaved changes. Do you really want to go back to the start and lose your progress?',
      loading_project: 'Loading project...',
      oops: 'Oops!',
      invalid_token: 'Project not found or invalid link.',
      invalid_data: 'Project file is corrupted.',
      network_error: 'Connection error. Check your internet.',
      unknown_error: 'An unknown error occurred.'
    },
    workspace: {
      loaded_title: 'Coding environment loaded!',
      active_lib: 'Active library:',
      grid_size: 'Grid size:',
      placeholder: '(Blockly and Canvas will be rendered here)',
      drag_resize: 'Drag to resize',
      actor_alt: 'Caramelo'
    },
    blocks: {
      start: 'When start',
      paint: 'Paint',
      move_up: 'Move up',
      move_down: 'Move down',
      move_left: 'Move left',
      move_right: 'Move right',
      define: 'Define',
      call: 'Call',
      defaultFuncName: 'my function',
      move_forward: 'Move forward',
      move_backward: 'Move backward',
      turn_left: 'Turn left',
      turn_right: 'Turn right',
      repeat: 'Repeat'
    },
    toolbox: {
      start: 'Start',
      movement: 'Movement',
      movement_absolute: 'Absolute movement',
      movement_relative: 'Relative movement',
      actions: 'Actions',
      loops: 'Loops',
      functions: 'Functions'
    },
    player: {
      challenge: 'Challenge {number}',
      activity: 'Activity {number}',
      go_to_challenge: 'Go to this challenge',
      need_hint: 'Need a hint?',
      hint: 'Hint:',
      success: 'Success!',
      finish_tutorial: 'Finish tutorial',
      next_challenge: 'Next challenge →',
      tutorial_completed: 'Tutorial completed!',
      tutorial_completed_desc: 'You completed all challenges with excellence. You understood Caramelo and are ready to create your own personal projects!',
      save_tip: 'Remember to use the <strong>File > Save</strong> menu to save your solutions before leaving!',
      back_home: 'Back to home',
      step: 'Step',
      waiting_code: 'Waiting for code...',
      speed: 'Speed',
      reset_world: 'Reset world',
      run_code: 'Run code',
      resume: 'Resume execution',
      pause: 'Pause',
      step_by_step: 'Step by step',
      export_image: 'Export as image',
      editor_mode: 'Editor mode',
      full_screen: 'Full screen',
      default_drawing_name: 'drawing'
    },
    tutorials: {
      grade4: {
        c1: {
          title: 'Go right!',
          desc: 'Caramelo needs to reach the green block. Use the → Right block to move!',
          tip: 'Each → Right moves 1 cell. How many times do you need to use it to reach the green?',
          success: 'Congratulations! You moved Caramelo to the goal!'
        },
        c2: {
          title: 'Paint a line!',
          desc: 'Paint the 4 blocks in the line. Use Paint and → Right.',
          tip: 'Start by painting where you are, then go right and paint again!',
          success: 'Well done! You painted the entire line!'
        },
        c3: {
          title: 'Use Repeat!',
          desc: 'Paint a line of 6 blocks, but this time use the Repeat block to make it easier!',
          tip: 'Put Paint + Right inside the Repeat. Repeat 6 times!',
          success: 'Perfect! The Repeat block made your code much simpler!'
        },
        c4: {
          title: 'Paint everything!',
          desc: 'Paint all 12 blocks of the 4x3 grid blue. Use all movements!',
          tip: 'Paint row by row or column by column. Use Repeat to make it easier!',
          success: 'Excellent! You painted all blocks in the grid!'
        },
        c5: {
          title: 'Paint the frame!',
          desc: 'Paint only the borders of the 8x8 grid. Do not paint the blocks in the middle!',
          tip: 'Paint the entire top row, then the sides, and finally the bottom row. Use Repeat!',
          success: 'Fantastic! You painted the perfect frame without painting any extra blocks! 🎉'
        }
      },
      grade5: {
        c1: {
          title: 'Reach the goal!',
          desc: 'Caramelo needs to reach the green block at the end of the line. Use the Move forward block to advance!',
          tip: 'Each Move forward advances 1 step. How many steps to the green block?',
          success: 'You reached the goal! You learned to move Caramelo with precision.'
        },
        c2: {
          title: 'Paint the line!',
          desc: 'Paint all 8 blocks in the line. Use Paint and Move forward.',
          tip: 'Paint the current cell, move forward, paint the next... repeat for all 8 blocks!',
          success: 'Incredible! You painted the entire line — but it was quite a lot of work, right? There is a better way...'
        },
        c3: {
          title: 'Use Repeat!',
          desc: 'Paint the line again — but this time use the Repeat block.',
          tip: 'Put Paint + Move forward inside the Repeat. How many times do you need to repeat?',
          success: 'Perfect! The Repeat block made the code much smaller and more elegant!'
        },
        c4: {
          title: 'Use a function!',
          desc: 'Use the function that paints an entire line. Call it again to paint the second line!',
          tip: 'Navigate to the next line and call the function again.',
          success: 'Excellent! Functions let you reuse code — define once, use as many times as you want!'
        },
        c5: {
          title: 'Draw a square!',
          desc: 'Paint the perimeter of the square marked on the grid.',
          tip: 'Try: Repeat 4 times — Repeat 2×(Paint + Move forward), then Turn right.',
          success: 'Fantastic! You drew a square using code. You are a programmer!'
        },
        c6: {
          title: 'Frame!',
          desc: 'Paint only the edges of the canvas - the complete perimeter.',
          tip: 'Use Repeat for each side. After painting a side, turn to the next one!',
          success: 'Excellent! You created a perfect frame around the canvas!'
        },
        c7: {
          title: 'Change the eyes!',
          desc: 'Change the 2 black blocks to another color!',
          tip: 'Navigate to each black eye and paint. Use the commands to get there!',
          success: 'Perfect! You changed the eyes from black to another color!'
        },
        c8: {
          title: 'Paint the letter E!',
          desc: 'The letter E is in gray. Paint the entire letter with whatever color you want!',
          tip: 'Navigate through each line of the letter. Be careful: paint ONLY the letter!',
          success: 'Incredible! You colored the letter E completely!'
        }
      }
    },
    activities: {
      sd1_class1 : {
        a1: {
          title: 'Recreate your drawing!',
          desc: 'Use absolute commands to reproduce in the sandbox the drawing you made.'
        },
        a2: {
          title: 'Challenge a classmate!',
          desc: 'Swap drawings with a classmate and try to recreate their drawing using only relative commands: Move forward, Move backward, and Turn.'
        }
      },
      sd1_class2 : {
        a1: {
          title: 'Discover the Staircase movement!',
          desc: 'Now it\'s your turn, which commands make Caramelo move as if it were going down the stairs?'
        },
        a2: {
          title: 'Reducing commands!',
          desc: 'Use repeat blocks and find out how many blocks you can reduce.'
        }
      }
    },
    replay: {
      block: 'Block: {type}',
      field_change: "Field '{name}': {from} → {to}",
      connected: 'Connected to block: {id}',
      moved: 'Moved to: {position}',
      deleted: 'Blocks: {ids}',
      engine_speed: 'Speed: {speed}x',
      structural: 'Structural load'
    },
    history: {
      updateConfig: 'Grid change',
    }
  }
};
