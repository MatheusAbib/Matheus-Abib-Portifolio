export default {
    "logo":  "/assets/img/portfolio/organizador-arquivos/logo.png",
    "order":  [
                  "gallery",
                  "overview",
                  "technologies",
                  "features",
                  "palette",
                  "formats",
                  "security"
              ],
    "gallery":  [
                    {
                        "src":  "/assets/img/portfolio/organizador-arquivos/principal.png",
                        "title":  {
                                      "pt":  "Interface principal",
                                      "en":  "Main interface"
                                  }
                    },
                    {
                        "src":  "/assets/img/portfolio/organizador-arquivos/login.png",
                        "title":  {
                                      "pt":  "Autenticação",
                                      "en":  "Authentication"
                                  }
                    },
                    {
                        "src":  "/assets/img/portfolio/organizador-arquivos/login02.png",
                        "title":  {
                                      "pt":  "Autenticação — segunda visualização",
                                      "en":  "Authentication — second view"
                                  }
                    },
                    {
                        "src":  "/assets/img/portfolio/organizador-arquivos/admin.png",
                        "title":  {
                                      "pt":  "Painel administrativo",
                                      "en":  "Administration panel"
                                  }
                    }
                ],
    "overview":  [
                     {
                         "title":  {
                                       "pt":  "Apresentação",
                                       "en":  "Overview"
                                   },
                         "description":  {
                                             "pt":  "O Organizador de Arquivos é uma plataforma web que centraliza o gerenciamento de documentos digitais. Permite organizar arquivos em pastas e subpastas, consultar conteúdos diretamente no navegador e compartilhar recursos com outros usuários ou por links públicos. Reúne ainda ferramentas de personalização, histórico de versões e recuperação de itens excluídos.",
                                             "en":  "File Organizer is a web platform that centralizes digital document management. Users can organize files into folders and subfolders, preview content in the browser and share resources with other users or through public links. It also provides customization, version history and deleted item recovery."
                                         }
                     },
                     {
                         "title":  {
                                       "pt":  "Contexto e propósito",
                                       "en":  "Context and purpose"
                                   },
                         "description":  {
                                             "pt":  "O projeto busca reduzir dificuldades de localização de documentos, organização de grandes conjuntos de arquivos e colaboração com diferentes níveis de acesso. A proposta é reunir operações cotidianas em uma única interface, permitindo que cada usuário personalize seu ambiente e mantenha controle sobre seus conteúdos e compartilhamentos.",
                                             "en":  "The project addresses difficulties in finding documents, organizing large file collections and collaborating with different access levels. It brings everyday operations into one interface, allowing users to customize their workspace and retain control over their content and sharing."
                                         }
                     }
                 ],
    "technologies":  [
                         {
                             "title":  {
                                           "pt":  "Front-end",
                                           "en":  "Front-end"
                                       },
                             "icon":  "bi-layout-text-window",
                             "color":  "#8ba9bb",
                             "items":  [
                                           "React 19",
                                           "TypeScript 5",
                                           "Vite 8",
                                           "React Router 7",
                                           "CSS",
                                           "Axios",
                                           "React Icons"
                                       ]
                         },
                         {
                             "title":  {
                                           "pt":  "Back-end",
                                           "en":  "Back-end"
                                       },
                             "icon":  "bi-server",
                             "color":  "#a7aa63",
                             "items":  [
                                           "Node.js",
                                           "Express 5",
                                           "JWT",
                                           "Multer",
                                           "bcrypt",
                                           "Archiver",
                                           "Express Rate Limit"
                                       ]
                         },
                         {
                             "title":  {
                                           "pt":  "Banco de dados",
                                           "en":  "Database"
                                       },
                             "icon":  "bi-database",
                             "color":  "#d4b84c",
                             "items":  [
                                           "MySQL"
                                       ]
                         },
                         {
                             "title":  {
                                           "pt":  "Visualização",
                                           "en":  "File viewers"
                                       },
                             "icon":  "bi-eye",
                             "color":  "#bd8e6d",
                             "items":  [
                                           "mammoth",
                                           "xlsx",
                                           "pptx-preview",
                                           "Highlight.js",
                                           "React Markdown",
                                           "Remark GFM"
                                       ]
                         },
                         {
                             "title":  {
                                           "pt":  "Integrações",
                                           "en":  "Integrations"
                                       },
                             "icon":  "bi-plug",
                             "color":  "#a69abf",
                             "items":  [
                                           "Google OAuth",
                                           "Brevo"
                                       ]
                         },
                         {
                             "title":  {
                                           "pt":  "Hospedagem",
                                           "en":  "Hosting"
                                       },
                             "icon":  "bi-cloud",
                             "color":  "#8ba9bb",
                             "items":  [
                                           "Vercel"
                                       ]
                         }
                     ],
    "features":  [
                     {
                         "title":  {
                                       "pt":  "Autenticação e sessão",
                                       "en":  "Authentication and sessions"
                                   },
                         "description":  {
                                             "pt":  "Gerenciamento de contas e acesso às áreas protegidas.",
                                             "en":  "Account management and access to protected areas."
                                         },
                         "items":  [
                                       {
                                           "pt":  "Cadastro e login automático, autenticação JWT e Google.",
                                           "en":  "Registration and automatic login, JWT and Google authentication."
                                       },
                                       {
                                           "pt":  "Vinculação de conta Google e recuperação de senha por e-mail.",
                                           "en":  "Google account linking and email password recovery."
                                       },
                                       {
                                           "pt":  "Encerramento automático de sessões expiradas e notificações.",
                                           "en":  "Automatic expiration of sessions and notifications."
                                       }
                                   ]
                     },
                     {
                         "title":  {
                                       "pt":  "Gerenciamento de arquivos",
                                       "en":  "File management"
                                   },
                         "description":  {
                                             "pt":  "Operações individuais e em lote para organizar documentos.",
                                             "en":  "Individual and bulk operations for document organization."
                                         },
                         "items":  [
                                       {
                                           "pt":  "Upload múltiplo de até 1 GB, com arrastar e soltar e progresso individual.",
                                           "en":  "Multiple uploads up to 1 GB, drag and drop and individual progress."
                                       },
                                       {
                                           "pt":  "Renomear, mover, excluir e selecionar múltiplos itens.",
                                           "en":  "Rename, move, delete and select multiple items."
                                       },
                                       {
                                           "pt":  "Download individual ou compactado em ZIP.",
                                           "en":  "Individual or ZIP downloads."
                                       },
                                       {
                                           "pt":  "Detalhes de formato, tamanho, data e miniaturas.",
                                           "en":  "Format, size, date and thumbnail details."
                                       }
                                   ]
                     },
                     {
                         "title":  {
                                       "pt":  "Pastas e navegação",
                                       "en":  "Folders and navigation"
                                   },
                         "description":  {
                                             "pt":  "Estrutura hierárquica personalizável para organizar conteúdos.",
                                             "en":  "Customizable hierarchical content organization."
                                         },
                         "items":  [
                                       {
                                           "pt":  "Pastas e subpastas com hierarquia ilimitada e árvore recolhível.",
                                           "en":  "Unlimited folder nesting and collapsible tree."
                                       },
                                       {
                                           "pt":  "Navegação por caminho clicável e contagem recursiva de arquivos.",
                                           "en":  "Clickable breadcrumbs and recursive file counts."
                                       },
                                       {
                                           "pt":  "Movimentação por arrastar e soltar, cores, ícones e fixação.",
                                           "en":  "Drag-and-drop moves, colors, icons and pinning."
                                       }
                                   ]
                     },
                     {
                         "title":  {
                                       "pt":  "Compartilhamento e colaboração",
                                       "en":  "Sharing and collaboration"
                                   },
                         "description":  {
                                             "pt":  "Distribuição de conteúdos com controle de acesso.",
                                             "en":  "Content distribution with access control."
                                         },
                         "items":  [
                                       {
                                           "pt":  "Compartilhamento por e-mail com permissões de visualizar ou editar.",
                                           "en":  "Email sharing with view or edit permissions."
                                       },
                                       {
                                           "pt":  "Links públicos para arquivos e pastas sem exigir cadastro.",
                                           "en":  "Public file and folder links without registration."
                                       },
                                       {
                                           "pt":  "Validade, permissão de download e revogação de links.",
                                           "en":  "Expiration, download permissions and link revocation."
                                       },
                                       {
                                           "pt":  "Gerenciamento de compartilhamentos enviados e recebidos.",
                                           "en":  "Management of sent and received shares."
                                       }
                                   ]
                     },
                     {
                         "title":  {
                                       "pt":  "Busca e organização",
                                       "en":  "Search and organization"
                                   },
                         "description":  {
                                             "pt":  "Recursos para localizar e classificar conteúdos rapidamente.",
                                             "en":  "Tools for quickly finding and classifying content."
                                         },
                         "items":  [
                                       {
                                           "pt":  "Busca global em tempo real, filtros por formato e etiquetas.",
                                           "en":  "Real-time global search, format and tag filters."
                                       },
                                       {
                                           "pt":  "Favoritos, etiquetas coloridas e comentários editáveis.",
                                           "en":  "Favorites, colored tags and editable comments."
                                       },
                                       {
                                           "pt":  "Ordenação, paginação configurável e histórico de arquivos recentes.",
                                           "en":  "Sorting, configurable pagination and recent file history."
                                       }
                                   ]
                     },
                     {
                         "title":  {
                                       "pt":  "Versionamento e lixeira",
                                       "en":  "Versioning and trash"
                                   },
                         "description":  {
                                             "pt":  "Controle de alterações e recuperação de conteúdos.",
                                             "en":  "Change tracking and content recovery."
                                         },
                         "items":  [
                                       {
                                           "pt":  "Envio de novas versões e consulta ao histórico.",
                                           "en":  "Upload new versions and browse history."
                                       },
                                       {
                                           "pt":  "Download, restauração e exclusão de versões anteriores.",
                                           "en":  "Download, restore and delete previous versions."
                                       },
                                       {
                                           "pt":  "Exclusão lógica de arquivos, pastas e versões, preservando a localização original.",
                                           "en":  "Soft deletion of files, folders and versions, preserving original location."
                                       },
                                       {
                                           "pt":  "Recuperação ou exclusão permanente com confirmação.",
                                           "en":  "Recovery or confirmed permanent deletion."
                                       }
                                   ]
                     },
                     {
                         "title":  {
                                       "pt":  "Visualizadores integrados",
                                       "en":  "Integrated viewers"
                                   },
                         "description":  {
                                             "pt":  "Consulta de conteúdos sem precisar baixar cada arquivo.",
                                             "en":  "Preview content without downloading every file."
                                         },
                         "items":  [
                                       {
                                           "pt":  "PDF, Word, Excel com múltiplas abas e PowerPoint.",
                                           "en":  "PDF, Word, multi-sheet Excel and PowerPoint."
                                       },
                                       {
                                           "pt":  "Imagens com zoom, áudio, vídeo e fontes.",
                                           "en":  "Images with zoom, audio, video and fonts."
                                       },
                                       {
                                           "pt":  "Código com destaque de sintaxe, Markdown, JSON e XML.",
                                           "en":  "Syntax-highlighted code, Markdown, JSON and XML."
                                       },
                                       {
                                           "pt":  "Busca, cópia e alternância de visualização conforme o formato.",
                                           "en":  "Search, copy and view switching depending on format."
                                       }
                                   ]
                     },
                     {
                         "title":  {
                                       "pt":  "Produtividade e perfil",
                                       "en":  "Productivity and profile"
                                   },
                         "description":  {
                                             "pt":  "Personalização da experiência e acesso rápido a operações.",
                                             "en":  "Personalized experience and quick access to operations."
                                         },
                         "items":  [
                                       {
                                           "pt":  "Atalhos de teclado, seleção múltipla e operações em lote.",
                                           "en":  "Keyboard shortcuts, multi-selection and bulk operations."
                                       },
                                       {
                                           "pt":  "Preferências persistentes de visualização, ordenação e tema.",
                                           "en":  "Persistent view, sorting and theme preferences."
                                       },
                                       {
                                           "pt":  "Edição de perfil, central de notificações e pastas fixadas.",
                                           "en":  "Profile editing, notification center and pinned folders."
                                       }
                                   ]
                     },
                     {
                         "title":  {
                                       "pt":  "Administração",
                                       "en":  "Administration"
                                   },
                         "description":  {
                                             "pt":  "Área restrita para acompanhamento e gerenciamento de contas.",
                                             "en":  "Restricted area for monitoring and managing accounts."
                                         },
                         "items":  [
                                       {
                                           "pt":  "Estatísticas de usuários, arquivos, pastas e espaço.",
                                           "en":  "User, file, folder and storage statistics."
                                       },
                                       {
                                           "pt":  "Consulta e edição de usuários com paginação.",
                                           "en":  "Paginated user browsing and editing."
                                       },
                                       {
                                           "pt":  "Inativação e reativação com justificativa, promoção e exclusão de contas.",
                                           "en":  "Account deactivation and reactivation with justification, promotion and deletion."
                                       }
                                   ]
                     },
                     {
                         "title":  {
                                       "pt":  "Interface e experiência",
                                       "en":  "Interface and experience"
                                   },
                         "description":  {
                                             "pt":  "Identidade visual consistente e feedback durante as operações.",
                                             "en":  "Consistent visual identity and operational feedback."
                                         },
                         "items":  [
                                       {
                                           "pt":  "Temas claro e escuro persistentes e interface responsiva.",
                                           "en":  "Persistent light and dark themes and responsive interface."
                                       },
                                       {
                                           "pt":  "Formulários animados, painéis laterais e superfícies translúcidas.",
                                           "en":  "Animated forms, side panels and translucent surfaces."
                                       },
                                       {
                                           "pt":  "Notificações, indicadores de carregamento, validação e confirmações.",
                                           "en":  "Notifications, loading indicators, validation and confirmations."
                                       }
                                   ]
                     }
                 ],
    "palette":  [
                    {
                        "title":  {
                                      "pt":  "Tema claro",
                                      "en":  "Light theme"
                                  },
                        "colors":  [
                                       {
                                           "title":  {
                                                         "pt":  "Fundo",
                                                         "en":  "Background"
                                                     },
                                           "hex":  "#FCF9F4"
                                       },
                                       {
                                           "title":  {
                                                         "pt":  "Superfície",
                                                         "en":  "Surface"
                                                     },
                                           "hex":  "#FFFFFF"
                                       },
                                       {
                                           "title":  {
                                                         "pt":  "Destaque",
                                                         "en":  "Accent"
                                                     },
                                           "hex":  "#B88B4A"
                                       },
                                       {
                                           "title":  {
                                                         "pt":  "Seleção",
                                                         "en":  "Selection"
                                                     },
                                           "hex":  "#EAE0D2"
                                       },
                                       {
                                           "title":  {
                                                         "pt":  "Bordas",
                                                         "en":  "Borders"
                                                     },
                                           "hex":  "#EAE5DD"
                                       },
                                       {
                                           "title":  {
                                                         "pt":  "Texto principal e rodapé",
                                                         "en":  "Primary text and footer"
                                                     },
                                           "hex":  "#2C2C2C"
                                       }
                                   ]
                    },
                    {
                        "title":  {
                                      "pt":  "Tema escuro",
                                      "en":  "Dark theme"
                                  },
                        "colors":  [
                                       {
                                           "title":  {
                                                         "pt":  "Fundo",
                                                         "en":  "Background"
                                                     },
                                           "hex":  "#21262D"
                                       },
                                       {
                                           "title":  {
                                                         "pt":  "Superfície",
                                                         "en":  "Surface"
                                                     },
                                           "hex":  "#2D333B"
                                       },
                                       {
                                           "title":  {
                                                         "pt":  "Destaque",
                                                         "en":  "Accent"
                                                     },
                                           "hex":  "#E0B072"
                                       },
                                       {
                                           "title":  {
                                                         "pt":  "Seleção e bordas",
                                                         "en":  "Selection and borders"
                                                     },
                                           "hex":  "#444C56"
                                       },
                                       {
                                           "title":  {
                                                         "pt":  "Texto principal",
                                                         "en":  "Primary text"
                                                     },
                                           "hex":  "#E6EDF3"
                                       }
                                   ]
                    }
                ],
    "formats":  [
                    {
                        "title":  {
                                      "pt":  "Documentos e mídias",
                                      "en":  "Documents and media"
                                  },
                        "description":  {
                                            "pt":  "PDF, DOC/DOCX, XLS/XLSX, PPT/PPTX, TXT, RTF, Markdown, imagens, áudio e vídeo.",
                                            "en":  "PDF, DOC/DOCX, XLS/XLSX, PPT/PPTX, TXT, RTF, Markdown, images, audio and video."
                                        }
                    },
                    {
                        "title":  {
                                      "pt":  "Código e outros formatos",
                                      "en":  "Code and other formats"
                                  },
                        "description":  {
                                            "pt":  "Código, dados, configurações, compactados, fontes, CAD, design, LibreOffice, livros digitais, executáveis e certificados. O armazenamento não garante visualização embutida.",
                                            "en":  "Code, data, configuration, archives, fonts, CAD, design, LibreOffice, ebooks, executables and certificates. Storage does not guarantee embedded preview."
                                        }
                    }
                ],
    "security":  [
                     {
                         "title":  {
                                       "pt":  "Sessões e senhas",
                                       "en":  "Sessions and passwords"
                                   },
                         "description":  {
                                             "pt":  "bcrypt (10 rounds), JWT de 7 dias, tokens temporários e limitação de requisições.",
                                             "en":  "bcrypt (10 rounds), seven-day JWT, temporary tokens and rate limiting."
                                         }
                     },
                     {
                         "title":  {
                                       "pt":  "Controle de acesso",
                                       "en":  "Access control"
                                   },
                         "description":  {
                                             "pt":  "Middleware de autenticação e administração, validação de propriedade e permissões, links revogáveis e criptografia AES-256-GCM para tokens recuperáveis de links de pastas.",
                                             "en":  "Authentication and admin middleware, ownership and permission checks, revocable links and AES-256-GCM encryption for recoverable folder-link tokens."
                                         }
                     },
                     {
                         "title":  {
                                       "pt":  "Proteção de recursos",
                                       "en":  "Resource protection"
                                   },
                         "description":  {
                                             "pt":  "CORS controlado, variáveis de ambiente, proteção contra movimentação circular e confirmação de exclusões permanentes.",
                                             "en":  "Controlled CORS, environment variables, circular folder move protection and permanent deletion confirmation."
                                         }
                     }
                 ]
};