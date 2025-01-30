export interface AcademicoArea {
  id: number;
  nome: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface AcademicoAvaliacao {
  id: number;
  avaliar: string;
  ingles: string;
  status?: string;
  justificativa?: string;
  meio: string;
  entrevista_id?: number;
  inscricao_id: number;
  processo_selecao_id?: number;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AcademicoCandidato {
  id: number;
  cpf?: bigint;
  nome: string;
  nome_certificado?: string;
  residencial?: string;
  comercial?: string;
  celular?: string;
  email: string;
  skype?: string;
  linkedin?: string;
  como_chegou?: string;
  como_chegou_outros?: string;
  rg?: string;
  nascimento?: Date;
  sexo?: string;
  nacionalidade?: string;
  mae?: string;
  estadocivil?: string;
  passaporte?: string;
  arquivo_curriculo?: string;
  arquivo_teste_admissao?: string;
  arquivo_historico?: string;
  arquivo_historico_iag?: string;
  arquivo_historico_puc?: string;
  arquivo_historico_convenio?: string;
  arquivo_historico_funcionario?: string;
  contato_preferencial?: string;
  ano_conclusao?: number;
  outros_cursos?: string;
  publicacoes_academicas?: string;
  motivos?: string;
  concordo_cronograma?: string;
  dt_atualizacao?: Date;
  dt_cadastro: Date;
  area_conhecimento?: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
  funcionario_puc?: string;
  funcionario_convenio?: string;
  ex_aluno_iag?: string;
  ex_aluno_puc?: string;
  puc_conclusao?: string;
  iag_conclusao?: string;
}

export interface AcademicoContato {
  id: number;
  inscricao_id: number;
  status?: string;
  motivo?: string;
  nota?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AcademicoCurso {
  id: number;
  tipo_id: number;
  codigo: string;
  nome: string;
  cne_num?: string;
  data_resolucao?: Date;
  aprovacao_cep?: string;
  status: string;
  criado_por?: string;
  criado_em?: Date;
  alterado_por?: string;
  alterado_em?: Date;
  excluido_por?: string;
  excluido_em?: Date;
  slug: string;
}

export interface AcademicoCursoCoordenadorAcademico {
  curso_id: number;
  professor_id: number;
}

export interface AcademicoCursoCoordenadorExecutivo {
  curso_id: number;
  professor_id: number;
}

export interface AcademicoCursoCorpoDocente {
  curso_id: number;
  professor_id: number;
}

export interface AcademicoCursoDocumentacao {
  curso_id: number;
  documentacao_id: number;
}

export interface AcademicoCursoSecretaria {
  curso_id: number;
  matricula: string;
}

export interface AcademicoCursoTipo {
  id: number;
  area_id: number;
  nome: string;
  modalidade: ['PRESENCIAL', 'EAD', 'HÍBRIDA'];
  email?: string;
  view?: string;
  criado_por?: string;
  criado_em?: Date;
  alterado_por?: string;
  alterado_em?: Date;
  excluido_por?: string;
  excluido_em?: Date;
}

export interface AcademicoCursoTurno {
  curso_id: number;
  turno_id: number;
}

export interface AcademicoDisciplina {
  id: number;
  tipo_curso_id: number;
  codigo: string;
  nome: string;
  tema?: string;
  carga_horaria?: number;
  ementa?: string;
  status?: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface AcademicoDocumentacao {
  id: number;
  nome: string;
  criado_por?: string;
  criado_em?: Date;
  alterado_por?: string;
  alterado_em?: Date;
  excluido_por?: string;
  excluido_em?: Date;
}

export interface AcademicoEdicao {
  id: number;
  nome: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AcademicoEmpresa {
  id: number;
  nome?: string;
  fantasia?: string;
  cnpj?: string;
  inscricao_estadual?: string;
  inscricao_municipal?: string;
  cep?: string;
  endereco?: string;
  numero?: string;
  complemento?: string;
  bairro?: string;
  cidade?: string;
  estado?: string;
  email?: string;
  telefone?: string;
  obs?: string;
  status?: string;
  criado_por?: string;
  criado_em: Date;
  alterado_por?: string;
  alterado_em: Date;
}

export interface AcademicoEncaminhamento {
  id: number;
  inscricao_id: number;
  professor_id: number;
  curso_id: number;
  justificativa: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AcademicoEndereco {
  id: number;
  tipo: string;
  rua: string;
  numero: string;
  bairro: string;
  cidade: string;
  estado: string;
  pais?: string;
  cep: string;
  complemento?: string;
  candidato_id: number;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AcademicoEntrevista {
  id: number;
  inscricao_id: number;
  horario_professor_id: number;
  entrevista_meio?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AcademicoExperiencia {
  id: number;
  empresa: string;
  cargo: string;
  area_atuacao?: string;
  descricao?: string;
  inicio?: Date;
  termino?: Date;
  tempo?: string;
  candidato_id: number;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AcademicoFaleCoordenador {
  id: number;
  nome?: string;
  email?: string;
  telefone?: string;
  mensagem?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  meio_entrevista?: string;
  horario_professor_id: number;
}

export interface AcademicoFeriado {
  id: number;
  feriado: string;
  data: Date;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AcademicoFormacao {
  id: number;
  curso: string;
  nivel?: string;
  instituicao: string;
  area_conhecimento?: string;
  ano_conclusao?: number;
  candidato_id: number;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AcademicoHorarioProfessor {
  id: number;
  inicio?: Date;
  termino?: Date;
  professor_id: number;
  horario_tipo_id: number;
  horario_transferido: boolean;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface AcademicoHorarioTipo {
  id: number;
  nome: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface AcademicoIdioma {
  id: number;
  nivel: string;
  idioma: string;
  candidato_id: number;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AcademicoInscricao {
  id: number;
  candidato_id: number;
  processo_selecao_id: number;
  matricula_sgu?: string;
  dinamize_field_lov_code?: string;
  dinamize_field_lov_code2?: string;
  data_matricula?: Date;
  dt_status: Date;
  status?: string;
  dt_termos_aceite?: string;
  dt_confirmacao_matricula?: Date;
  graduacao?: string;
  dt_inscricao: Date;
  lembrete?: string;
  justificativa?: string;
  codigo_promocional?: string;
  campanha_token?: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface AcademicoInscricaoHistorico {
  id: number;
  status: string;
  inscricao_id: number;
  processo_selecao_id: number;
  dt_status: Date;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AcademicoMatricula {
  id: number;
  inscricao_id: number;
  cliente_id?: number;
  tipo?: string;
  inicio?: string;
  matricula?: string;
  enviar_fatura?: number;
  valor_curso?: number;
  valor_pago?: number;
  valor_extenso?: string;
  parcelas?: number;
  juros?: number;
  valor_matricula?: number;
  vencimento_parcela?: Date;
  nosso_numero?: string;
  boleto?: string;
  cartao?: string;
  url_card?: string;
  url_back?: string;
  id_cobranca?: number;
  parcelas_num?: number;
  credito_debito?: string;
  cartao_comprovante?: string;
  data_status?: Date;
  status?: string;
  descricao?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  candidato?: string;
  curso?: string;
  periodo?: string;
  valor_parcela?: number;
  valor_desconto?: number;
  cond_pagamento?: string;
  primeira_parcela?: number;
  vencimento_primeira?: Date;
}

export interface AcademicoMatriculaDesconto {
  id: number;
  inscricao_id: number;
  nome?: string;
  data_limite: Date;
  desconto: number;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AcademicoMatriculaEmpresa {
  id: number;
  empresa_id: number;
  curso_id: number;
  turno_id: number;
  periodo_id: number;
  cliente_id?: number;
  tipo?: string;
  valor_curso?: number;
  valor_desconto?: number;
  valor_pago?: number;
  percentual_desconto?: number;
  nosso_numero?: string;
  boleto?: string;
  vencimento?: Date;
  data_status?: Date;
  status?: string;
  enviar_fatura?: number;
  solicitar_nota?: number;
  obs?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em: Date;
  alterado_em: Date;
}

export interface AcademicoMatriculaEmpresaAluno {
  empresa_id: number;
  inscricao_id: number;
}

export interface AcademicoMetasgu {
  id: number;
  periodo_id: number;
  curso_id: number;
  turma: string;
  meta: string;
  cod_meta?: string;
  id_meta_fase?: string;
  centro_custo: number;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AcademicoParametro {
  tabela: string;
  id?: number;
  papel: string;
}

export interface AcademicoPeriodo {
  id: number;
  nome: string;
  periodo?: string;
  ano?: number;
  mes?: number;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
  inicio?: Date;
  termino?: Date;
}

export interface AcademicoProcessoSelecao {
  id: number;
  area_id: number;
  tipo_id: number;
  curso_id: number;
  turno_id: number;
  periodo_id: number;
  dinamize_field_code?: string;
  dinamize_field_code2?: string;
  edicao_id?: number;
  inicio?: Date;
  termino?: Date;
  status?: string;
  descricao: string;
  dt_encerrado?: Date;
  inicio_turma?: string;
  valor?: string;
  parcelas?: number;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface AcademicoProcessoSelecaoDataMestrado {
  id: number;
  processo_selecao_id: bigint;
  data_selecionados_redacao?: Date;
  data_prova_redacao?: Date;
  data_selecionados_entrevista?: Date;
  data_inicio_entrevistas?: Date;
  data_termino_entrevistas?: Date;
  data_divulgacao?: Date;
  data_termino_pre_matriculas?: Date;
  data_termino_matriculas?: Date;
  data_inicio_confirmacao?: Date;
  data_termino_confirmacao?: Date;
  criado_por?: string;
  criado_em?: Date;
  alterado_por?: string;
  alterado_em?: Date;
}

export interface AcademicoProcessoSelecaoDesconto {
  id: number;
  processo_selecao_id: number;
  nome?: string;
  data_limite: Date;
  desconto: number;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AcademicoProfessor {
  id: number;
  professor_tipo_id: number;
  nome: string;
  matricula: string;
  titulacao?: string;
  email?: string;
  lattes?: string;
  status: string;
  deseja_entrevistar: string;
  qtde_candidato_entrevista?: number;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface AcademicoProfessorEntrevistaMeio {
  id: number;
  professor_id: number;
  entrevista_meio: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AcademicoProfessorTipo {
  id: number;
  nome: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface AcademicoTurno {
  id: number;
  nome: string;
  inicio: Date;
  termino: Date;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface AdminMenu {
  id: number;
  name: string;
  name_unique: string;
  parent?: number;
  route?: string;
  permission?: string;
  order?: number;
  data: Date;
  criado_por?: string;
  criado_em?: Date;
  alterado_por?: string;
  alterado_em?: Date;
}

export interface AdminMenuOperacao {
  id: number;
  pai: string;
  filho: string;
  criado_por?: string;
  criado_em?: Date;
  alterado_por?: string;
  alterado_em?: Date;
}

export interface AdminUser {
  username: string;
  email?: string;
  nome?: string;
  matricula?: string;
  authkey?: string;
  criado_por?: string;
  criado_em?: Date;
  alterado_por?: string;
  alterado_em?: Date;
}

export interface ArquivoAluno {
  id: number;
  nome: string;
  turma_id: number;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface ArquivoCurso {
  id: number;
  nome: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface ArquivoDocumentoAluno {
  id: number;
  aluno_id: number;
  documento: string;
  aluno: string;
  extensao?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface ArquivoDocumentoTurma {
  id: number;
  turma_id: number;
  documento: string;
  curso?: string;
  inicio?: string;
  fim?: string;
  turma_nome?: string;
  extensao?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface ArquivoTurma {
  id: number;
  curso_id: number;
  inicio: string;
  fim: string;
  turma_nome: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface AtividadesComplementaresAluno {
  id: number;
  matricula: string;
  nome: string;
  periodo: string;
  email: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface AtividadesComplementaresAtividadesExtensao {
  id: number;
  aluno_id: number;
  extensao_curso: string;
  extensao_instituicao_empresa: string;
  extensao_endereco?: string;
  extensao_duracao: number;
  extensao_data_inicio?: Date;
  extensao_data_termino?: Date;
  extensao_ead: string;
  extensao_objetivo_atividade: string;
  resumo_atividade: string;
  auto_avaliacao_nota: number;
  auto_avaliacao_aprendizado: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AtividadesComplementaresAtividadesRelevantes {
  id: number;
  aluno_id: number;
  atividade_nome: string;
  atividade_local: string;
  atividade_endereco: string;
  atividade_duracao: number;
  atividade_inicio?: Date;
  atividade_termino?: Date;
  objeto_atividade: string;
  resumo_atividade: string;
  caracterizacao_atividade: string;
  auto_avaliacao_nota: number;
  auto_avaliacao_aprendizado: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AtividadesComplementaresComunitaria {
  id: number;
  aluno_id: number;
  comunitaria_instituicao_ensino: string;
  comunitaria_projeto: string;
  comunitaria_carga_horaria: string;
  comunitaria_local: string;
  comunitaria_endereco: string;
  comunitaria_data_inicio?: Date;
  comunitaria_data_termino?: Date;
  comunitaria_responsavel_projeto: string;
  comunitaria_funcao: string;
  relatorio_atividade: string;
  auto_avaliacao_nota: number;
  auto_avaliacao_aprendizado: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AtividadesComplementaresConcursosExposicoesMostras {
  id: number;
  aluno_id: number;
  evento_tipo: string;
  evento_nome: string;
  evento_titulo_trabalho: string;
  evento_professor_orientador: string;
  evento_area: string;
  evento_local: string;
  evento_endereco: string;
  evento_publicacao?: Date;
  objetivo_trabalho: string;
  resumo_trabalho: string;
  metodologia: string;
  conclusoes_obtidas: string;
  referencia_bibliograficas: string;
  auto_avaliacao_nota: number;
  auto_avaliacao_aprendizado: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AtividadesComplementaresCongressoSeminario {
  id: number;
  aluno_id: number;
  atividade_tipo: string;
  evento_nome: string;
  evento_tema: string;
  evento_local: string;
  evento_endereco: string;
  evento_data_inicio?: Date;
  evento_data_termino?: Date;
  evento_duracao: number;
  palestra_titulo: string;
  palestra_palestrante: string;
  palestra_duracao: number;
  palestra_titulo2?: string;
  palestra_palestrante2?: string;
  palestra_duracao2?: number;
  palestra_titulo3?: string;
  palestra_palestrante3?: string;
  palestra_duracao3?: number;
  resumo_evento: string;
  resumo_palestras: string;
  auto_avaliacao_nota: number;
  auto_avaliacao_aprendizado: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AtividadesComplementaresDefesaTeseDissertacao {
  id: number;
  aluno_id: number;
  evento_tipo: string;
  evento_instituicao_ensino: string;
  evento_data?: Date;
  evento_duracao: number;
  trabalho_titulo: string;
  trabalho_orientador_tese: string;
  trabalho_nome_candidato_titulo: string;
  trabalho_area: string;
  trabalho_departamento: string;
  resumo_conteudo: string;
  auto_avaliacao_nota: number;
  auto_avaliacao_aprendizado: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AtividadesComplementaresEmpresaJrIncubadora {
  id: number;
  aluno_id: number;
  estagio_area: string;
  estagio_projetos: string;
  estagio_carga_horaria: string;
  estagio_endereco: string;
  estagio_data_inicio?: Date;
  estagio_data_termino?: Date;
  estagio_responsavel: string;
  estagio_cargo: string;
  plano_atividade: string;
  caracterizacao_atividade: string;
  relacao_conhecimento: string;
  auto_avaliacao_nota: number;
  auto_avaliacao_aprendizado: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AtividadesComplementaresEstagioEmpresa {
  id: number;
  aluno_id: number;
  estagio_empresa: string;
  estagio_departamento: string;
  estagio_area: string;
  estagio_endereco: string;
  estagio_carga_horaria: number;
  estagio_data_inicio?: Date;
  estagio_data_termino?: Date;
  estagio_responsavel: string;
  estagio_cargo: string;
  plano_atividade: string;
  caracterizacao_atividade: string;
  relacao_conhecimento: string;
  auto_avaliacao_nota: number;
  auto_avaliacao_aprendizado: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AtividadesComplementaresEstagioInstituicaoGov {
  id: number;
  aluno_id: number;
  estagio_empresa: string;
  estagio_departamento: string;
  estagio_area: string;
  estagio_endereco: string;
  estagio_carga_horaria: number;
  estagio_data_inicio?: Date;
  estagio_data_termino?: Date;
  estagio_responsavel: string;
  estagio_cargo: string;
  plano_atividade: string;
  caracterizacao_atividade: string;
  relacao_conhecimento: string;
  auto_avaliacao_nota: number;
  auto_avaliacao_aprendizado: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AtividadesComplementaresEstagioLaboratorio {
  id: number;
  aluno_id: number;
  estagio_departamento: string;
  estagio_area: string;
  estagio_endereco: string;
  estagio_carga_horaria: number;
  estagio_data_inicio?: Date;
  estagio_data_termino?: Date;
  estagio_responsavel: string;
  estagio_cargo: string;
  plano_atividade: string;
  caracterizacao_atividade: string;
  relacao_conhecimento: string;
  auto_avaliacao_nota: number;
  auto_avaliacao_aprendizado: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AtividadesComplementaresEventosCientificos {
  id: number;
  aluno_id: number;
  publicacao_instituicao_ensino: string;
  publicacao_departamento: string;
  publicacao_professor_orientador: string;
  publicacao_area: string;
  publicacao_titulo_trabalho: string;
  evento_apresentado_trabalho: string;
  evento_local: string;
  evento_endereco: string;
  evento_data_apresentacao?: Date;
  resumo_trabalho: string;
  referencias_bibliograficas: string;
  auto_avaliacao_nota: number;
  auto_avaliacao_aprendizado: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AtividadesComplementaresEventosMostrasExpAssist {
  id: number;
  aluno_id: number;
  atividade_tipo?: string;
  atividade_evento_nome?: string;
  atividade_evento_tema?: string;
  atividade_evento_local?: string;
  atividade_evento_endereco?: string;
  atividade_evento_data_inicio?: Date;
  atividade_evento_data_final?: Date;
  atividade_evento_duracao?: string;
  atividade_palestra_titulo?: string;
  atividade_palestra_palestrante?: string;
  atividade_palestra_area?: string;
  atividade_palestra_local?: string;
  atividade_palestra_endereco?: string;
  atividade_palestra_data?: Date;
  atividade_palestra_duracao?: string;
  atividade_resumo: string;
  auto_avaliacao_nota: number;
  auto_avaliacao_aprendizado: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AtividadesComplementaresIniciacaoCientifica {
  id: number;
  aluno_id: number;
  projeto_departamento: string;
  projeto_professor_orientador: string;
  projeto_area: string;
  projeto_subarea?: string;
  projeto_pesquisa?: string;
  projeto_data_inicio?: Date;
  projeto_data_final?: Date;
  objetivo_pesquisa: string;
  resumo_pesquisa: string;
  metodologia: string;
  conclusoes_obtidas: string;
  referencia_bibliografica: string;
  auto_avaliacao_nota: number;
  auto_avaliacao_aprendizado: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AtividadesComplementaresMonitoria {
  id: number;
  aluno_id: number;
  monitoria_departamento: string;
  monitoria_disciplina: string;
  monitoria_codigo: string;
  monitoria_horaria_semanal: number;
  monitoria_inicio?: Date;
  monitoria_termino?: Date;
  atividade_realizada: string;
  auto_avaliacao_nota: number;
  auto_avaliacao_aprendizado: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AtividadesComplementaresMonografiaNaoCurriculares {
  id: number;
  aluno_id: number;
  publicacao_titulo: string;
  publicacao_orientador: string;
  publicacao_area: string;
  publicacao_evento_publicado: string;
  publicacao_instituicao_empresa: string;
  publicacao_endereco: string;
  publicacao_data: Date;
  trabalho_pesquisa_objetivo: string;
  trabalho_pesquisa_resumo: string;
  metodologia: string;
  conclusoes_obtidas: string;
  referencia_bibliograficas: string;
  auto_avaliacao_nota: number;
  auto_avaliacao_aprendizado: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AtividadesComplementaresParticipacaoEstudoSuperv {
  id: number;
  aluno_id: number;
  estudo_supervisionado_departamento: string;
  estudo_supervisionado_area: string;
  estudo_supervisionado_projeto: string;
  estudo_supervisionado_duracao: number;
  estudo_supervisionado_inicio?: Date;
  estudo_supervisionado_termino?: Date;
  professor_responsavel_departamento: string;
  professor_responsavel_area: string;
  professor_responsavel_nome: string;
  atividades_realizadas_objetivos_trabalho: string;
  atividades_realizadas_resumo_trabalho: string;
  metodologia: string;
  principais_conclusoes: string;
  referencias_bibliograficas: string;
  auto_avaliacao_nota: number;
  auto_avaliacao_aprendizado: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AtividadesComplementaresParticipacaoPesqInst {
  id: number;
  aluno_id: number;
  projeto_tepp_departamento: string;
  projeto_tepp_area: string;
  projeto_tepp_professor_responsavel: string;
  projeto_tepp_professor_inicio?: Date;
  projeto_tepp_professor_termino?: Date;
  atividades_tepp_atividades_operacionais: string;
  atividade_realizada: string;
  auto_avaliacao_nota: number;
  tepp_atividades_pesquisas_titulo: string;
  tepp_atividades_pesquisas_orientador: string;
  tepp_atividades_objetivo_pesquisa: string;
  tepp_atividades_resumo_pesquisa: string;
  tepp_atividades_metodologia: string;
  tepp_atividades_conclusoes: string;
  tepp_atividades_bibliografia: string;
  tepp_atividade_realizada: string;
  tepp_auto_avaliacao_nota: number;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AtividadesComplementaresPartProjIntegrados {
  id: number;
  aluno_id: number;
  estagio_administracao_responsavel: string;
  estagio_administracao_area: string;
  estagio_administracao_projeto: string;
  estagio_administracao_horaria_semanal: number;
  estagio_administracao_inicio?: Date;
  estagio_administracao_termino?: Date;
  relatorio_exercidas_plano_atividade: string;
  relatorio_exercidas_atividade_estagio: string;
  relatorio_exercidas_academicos_praticos: string;
  relatorio_auto_avaliacao_nota: number;
  relatorio_auto_avaliacao_aprendizado: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AtividadesComplementaresTrabalhosCientificos {
  id: number;
  aluno_id: number;
  trabalhos_publicacao_area: string;
  trabalhos_publicacao_titulo: string;
  trabalhos_publicacao_orientador: string;
  trabalhos_data_publicacao: Date;
  trabalhos_local_publicado: string;
  trabalhos_resumo_publicado: string;
  trabalhos_conclusoes_obtidas: string;
  trabalhos_bibliograficas: string;
  trabalhos_auto_avaliacao_nota: number;
  trabalhos_auto_avaliacao_aprendizado: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AtividadesComplementaresVisitasTecnicas {
  id: number;
  aluno_id: number;
  empresa_visitada: string;
  empresa_departamento: string;
  empresa_area: string;
  empresa_endereco: string;
  empresa_inicio?: Date;
  empresa_termino?: Date;
  empresa_duracao_hora: number;
  resumo_atividade: string;
  resumo_conteudo_apresentado: string;
  visitas_auto_avaliacao_nota: number;
  visitas_auto_avaliacao_aprendizado: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AuthAssignment {
  item_name: string;
  user_id: string;
  created_at?: number;
}

export interface AuthItem {
  name: string;
  type: number;
  description?: string;
  rule_name?: string;
  data?: string;
  created_at?: number;
  updated_at?: number;
}

export interface AuthItemChild {
  parent: string;
  child: string;
}

export interface AuthRule {
  name: string;
  data?: string;
  created_at?: number;
  updated_at?: number;
}

export interface AvaliacaoMestradoParametro {
  tabela: string;
  id?: number;
  papel: string;
}

export interface AvaliacaoAlunoExtraordinario {
  id: number;
  nome: string;
  matricula: string;
  email: string;
  curriculo_lattes?: string;
  status?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AvaliacaoAvaliacao {
  id: number;
  tipo_curso_id: number;
  escala_id: number;
  periodo_id: number;
  nome: string;
  inicio?: Date;
  termino?: Date;
  status?: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface AvaliacaoAvaliacaoPergunta {
  avaliacao_id: number;
  pergunta_id: number;
}

export interface AvaliacaoAvaliacaoTurma {
  avaliacao_id: number;
  turma_id: number;
  avaliacao_turma_status: ['ABERTO', 'FECHADO'];
}

export interface AvaliacaoEscala {
  id: number;
  tipo_curso_id: number;
  nome: string;
  de: number;
  ate: number;
  status?: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface AvaliacaoParametro {
  tabela: string;
  id?: number;
  papel: string;
}

export interface AvaliacaoPergunta {
  id: number;
  tipo_curso_id: number;
  nome: string;
  status?: string;
  posicao?: number;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface AvaliacaoPeriodo {
  id: number;
  nome: string;
  tipo_curso_id: number;
  status?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AvaliacaoProfessor {
  id: number;
  tipo?: string;
  nome: string;
  matricula: string;
  cargo?: string;
  situacao?: string;
  email?: string;
  username?: string;
  status?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AvaliacaoProfessorExtraordinario {
  id: number;
  tipo?: string;
  nome: string;
  matricula: string;
  cargo?: string;
  situacao?: string;
  email?: string;
  username?: string;
  status?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AvaliacaoResposta {
  id: number;
  tipo_curso_id: number;
  avaliacao_id: number;
  turma_id: number;
  pergunta_id: number;
  aluno_matricula: string;
  resposta?: number;
  status?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AvaliacaoSugestao {
  id: number;
  tipo_curso_id: number;
  avaliacao_id: number;
  turma_id: number;
  aluno_matricula: string;
  sugestao: string;
  status?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface AvaliacaoTurma {
  id: number;
  tipo_curso_id: number;
  curso_id: number;
  disciplina_id: number;
  professor_matricula: string;
  periodo_id: number;
  codigo: string;
  nome: string;
  envio_avaliacao?: number;
  status?: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface AvaliacaoTurmaAluno {
  turma_id: number;
  aluno_matricula: string;
}

export interface CampanhaCampanha {
  id: number;
  nome: string;
  token?: string;
  inicio?: Date;
  termino?: Date;
  status?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  curso_tipo_id: number;
}

export interface CarreiraAtividade {
  id: number;
  nome: string;
  dt_inicio_inscricao?: Date;
  dt_termino_inscricao?: Date;
  data: Date;
  local: string;
  turno?: string;
  publico_alvo?: string;
  quantidade_vagas: number;
  duracao: string;
  etapa?: string;
  descricao: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface CarreiraInscricao {
  id: number;
  atividade_id: number;
  departamento_id: number;
  nome: string;
  email: string;
  nascimento: Date;
  matricula: string;
  cpf: string;
  rg: string;
  expedicao?: Date;
  expedidor: string;
  telefone?: string;
  sexo?: string;
  curso?: string;
  ano_formatura?: string;
  relacionamento_puc?: string;
  termos_servico?: string;
  presenca?: string;
  cancelado?: string;
  observacao?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface Cidade {
  id: number;
  codigo_uf: number;
  codigo: number;
  nome: string;
  criado_por?: string;
  criado_em?: Date;
  alterado_por?: string;
  alterado_em?: Date;
}

export interface ConvenioContato {
  id: number;
  empresa_id: number;
  nome?: string;
  email?: string;
  telefone?: string;
  area?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  responsavel?: string;
}

export interface ConvenioEmpresa {
  id: number;
  empresa?: string;
  razao_social?: string;
  cnpj?: string;
  obs?: string;
  status?: string;
  desconto_curso?: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
  atividade?: string;
  funcionarios?: string;
}

export interface CrmContato {
  id: number;
  nome: string;
  email: string;
  tipo?: string;
  rua?: string;
  num?: string;
  bairro?: string;
  cidade?: string;
  estado?: string;
  cep?: string;
  complemento?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface CrmContatoTag {
  contato_id: number;
  tag_id: number;
}

export interface CrmTag {
  id: number;
  nome: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface CrmTelefone {
  id: number;
  contato_id: number;
  numero?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface Estado {
  id: number;
  nome: string;
  sigla: string;
  codigo: number;
  criado_por?: string;
  criado_em?: Date;
  alterado_por?: string;
  alterado_em?: Date;
}

export interface EventoArea {
  id: number;
  tipo: string;
  nome: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface EventoConsorcioEducacional {
  id: number;
  evento_id: number;
  nome: string;
  email: string;
  endereco?: string;
  nascimento?: string;
  estado_civil?: string;
  instituicao?: string;
  nivel?: string;
  curso?: string;
  ano_conclusao?: number;
  ingles?: string;
  celular?: string;
  residencial?: string;
  comercial?: string;
  empresa?: string;
  empresa_tempo?: string;
  cargo?: string;
  cargo_tempo?: string;
  conhecimento_avance?: string;
  expectativa_curso?: string;
  importancia_carreira?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface EventoDepartamento {
  id: number;
  nome: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface EventoDinamicaNetworking {
  id: number;
  evento_id: number;
  departamento_id: number;
  cpf?: string;
  nome?: string;
  email?: string;
  matricula?: string;
  celular?: string;
  telefone?: string;
  sexo?: string;
  data_nascimento?: string;
  curso?: string;
  ano_formatura?: number;
  relacionamento_puc?: string;
  publicar_dados?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface EventoEvento {
  id: number;
  nome: string;
  nome_concatenado?: string;
  codigo?: string;
  convidado?: string;
  local: string;
  inicio?: Date;
  termino?: Date;
  email?: string;
  tipo: string;
  area_id: number;
  area2_id: number;
  link?: string;
  vagas_qtde: number;
  curriculo?: string;
  slug: string;
  crm?: string;
  dinamize?: string;
  criado_por?: string;
  criado_em?: Date;
  alterado_por?: string;
  alterado_em?: Date;
  excluido_por?: string;
  excluido_em?: Date;
  data_evento?: string;
}

export interface EventoInscricao {
  id: number;
  evento_id: number;
  nome: string;
  nome_hash?: string;
  email: string;
  email_hash?: string;
  telefone?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface EventoPucPorUmDiaInscricao {
  id: number;
  nome: string;
  escola: string;
  email: string;
  celular: string;
  dt_inscricao: Date;
  criado_por?: string;
  criado_em?: Date;
  alterado_por?: string;
  alterado_em?: Date;
}

export interface EventoSemanaAdministracao {
  id: number;
  banca_id: number;
  nome: string;
  nome2: string;
  nome3: string;
  matricula: number;
  matricula2: number;
  matricula3: number;
  email: string;
  email2: string;
  email3: string;
  celular: string;
  celular2: string;
  celular3: string;
  previsao_formatura: number;
  previsao_formatura2: number;
  previsao_formatura3: number;
  curso: string;
  curso2: string;
  curso3: string;
  criado_por?: string;
  criado_em?: Date;
  alterado_por?: string;
  alterado_em?: Date;
}

export interface EventoSemanaAdministracao33 {
  id: number;
  evento_id: number;
  departamento_id: number;
  cpf?: string;
  nome?: string;
  email?: string;
  matricula?: string;
  celular?: string;
  telefone?: string;
  sexo?: string;
  data_nascimento?: string;
  curso?: string;
  ano_formatura?: number;
  relacionamento_puc?: string;
  publicar_dados?: string;
  link?: string;
  empresa1?: string;
  empresa2?: string;
  empresa3?: string;
  empresa4?: string;
  empresa5?: string;
  empresa6?: string;
  empresa7?: string;
  empresa8?: string;
  empresa9?: string;
  empresa10?: string;
  empresa11?: string;
  empresa12?: string;
  empresa13?: string;
  empresa14?: string;
  empresa15?: string;
  empresa16?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface EventoSemanaAdministracaoBanca {
  id: number;
  nome: string;
  qtd_vagas: number;
  criado_por?: string;
  criado_em?: Date;
  alterado_por?: string;
  alterado_em?: Date;
}

export interface Idioma {
  id: number;
  nome: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface InscricaoParametro {
  tabela: string;
  id?: number;
  papel: string;
}

export interface Migration {
  version: string;
  apply_time?: number;
}

export interface MonitoriaCurso {
  id: number;
  nome: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface MonitoriaDisciplina {
  id: number;
  codigo?: string;
  nome: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface MonitoriaHorarioMonitor {
  id: number;
  inscricao_id: number;
  semana?: string;
  horario?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface MonitoriaInscricao {
  id: number;
  processo_selecao_id: number;
  curso_id: number;
  cpf: bigint;
  nome: string;
  matricula: string;
  rg: string;
  expedidor: string;
  periodo: string;
  cr_acumulado: string;
  nacionalidade: string;
  celular: string;
  email: string;
  estagiando: string;
  estagiar_neste_periodo: string;
  obs?: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface MonitoriaInscricaoDisciplina {
  id: number;
  inscricao_id: number;
  professor_matricula: string;
  professor_nome: string;
  disciplina_id: number;
  grau: string;
  obs?: string;
  monitor_admitido?: string;
  prioridade?: number;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  ano_disciplina: string;
}

export interface MonitoriaPeriodo {
  id: number;
  nome: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface MonitoriaProcessoSelecao {
  id: number;
  periodo_id: number;
  inicio: Date;
  termino: Date;
  status?: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface MonitoriaProfessor {
  id: number;
  nome: string;
  matricula: string;
  cargo?: string;
  situacao?: string;
  email?: string;
  username?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface Pais {
  id: number;
  nome: string;
  criado_por?: string;
  criado_em?: Date;
  alterado_por?: string;
  alterado_em?: Date;
}

export interface RelatorioParametro {
  tabela: string;
  id?: number;
  papel: string;
}

export interface SalaAulaAluno {
  id: number;
  nome: string;
  matricula?: string;
  email: string;
  email2?: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface SalaAulaCronograma {
  id: number;
  tipo_curso_id?: number;
  curso_id?: number;
  disciplina_id?: number;
  periodo_id?: number;
  turma_id?: number;
  professor_id?: number;
  tipo_id: number;
  sala_id: number;
  turno_id: number;
  status_id: number;
  responsavel_id?: number;
  solicitante?: string;
  tipo_aula?: ['EVENTO', 'EVENTO HÍBRIDO', 'AULA ONLINE', 'AULA HÍBRIDA', 'AULA PRESENCIAL'];
  inicio: Date;
  termino: Date;
  envio_link?: Date;
  aluno_qtde?: number;
  alterar_aula?: number;
  cancelar_aula?: number;
  confirmar_aula?: number;
  encerrado: boolean;
  licenciado: boolean;
  obs?: string;
  equipamento_extra?: string;
  link?: string;
  host_id?: string;
  link_id?: bigint;
  link_prof?: string;
  senha?: string;
  gravacao?: string;
  gravacao_uuids?: string;
  gravacao_link?: string;
  gravacao_download?: string;
  gravacao_senha?: string;
  vimeo_video_ids?: string;
  dia?: boolean;
  mes?: boolean;
  ano?: boolean;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface SalaAulaEquipamento {
  id: number;
  nome: string;
  patrimonio?: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface SalaAulaFeriado {
  id: number;
  nome: string;
  data: Date;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface SalaAulaParametro {
  tabela: string;
  id?: number;
  papel: string;
}

export interface SalaAulaProfessor {
  id: number;
  nome: string;
  email: string;
  email2?: string;
  email_iag?: string;
  vimeo_project_id?: number;
  usuario_moodle?: string;
  matricula?: string;
  tipo?: string;
  titulacao?: string;
  departamento?: string;
  status?: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface SalaAulaResponsavel {
  id: number;
  nome: string;
  prioridade: boolean;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface SalaAulaSala {
  id: number;
  tipo_id: number;
  nome: string;
  codigo?: string;
  lotacao?: boolean;
  status: string;
  link?: string;
  sala_id?: string;
  conta?: string;
  senha?: string;
  responsavel?: string;
  obs?: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface SalaAulaSalaEquipamento {
  sala_id: number;
  equipamento_id: number;
}

export interface SalaAulaSalaSoftware {
  sala_id: number;
  software_id: number;
}

export interface SalaAulaSoftware {
  id: number;
  nome: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface SalaAulaSolicitante {
  id: number;
  nome: string;
  matricula?: string;
  cargo?: string;
  situacao?: string;
  email?: string;
  username?: string;
  status?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface SalaAulaStatus {
  id: number;
  nome: string;
  border_color?: string;
  background_color?: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface SalaAulaTipo {
  id: number;
  nome: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface SalaAulaTipoAlocacao {
  id: number;
  nome: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface SalaAulaTurma {
  id: number;
  area_id: number;
  tipo_curso_id: number;
  curso_id: number;
  disciplina_id: number;
  periodo_id: number;
  professor_id?: number;
  anfitriao_id: number;
  codigo?: string;
  nome: string;
  confirmar_aula?: number;
  alterar_aula?: number;
  cancelar_aula?: number;
  envio_avaliacao?: number;
  status?: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface SalaAulaTurmaAluno {
  turma_id: number;
  aluno_id: number;
}

export interface SalaAulaTurmaProfessor {
  turma_id: number;
  professor_id: number;
  ordem: boolean;
}

export interface SalaAulaTurmaUsuarioExtra {
  turma_id: number;
  matricula: string;
  nome: string;
  email?: string;
}

export interface SalaAulaTurno {
  id: number;
  nome: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface UsuarioAluno {
  id: number;
  matricula: string;
  nome: string;
  curso: string;
  situacao: string;
  email?: string;
  username?: string;
  area?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  email_pessoal?: string;
}

export interface UsuarioExtraordinario {
  id: number;
  tipo_id: number;
  area?: string;
  matricula: string;
  nome: string;
  situacao: string;
  curso?: string;
  email?: string;
  username?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface UsuarioFuncionario {
  id: number;
  matricula: string;
  nome: string;
  cargo: string;
  situacao: string;
  email?: string;
  username?: string;
  area?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface UsuarioParametro {
  tabela: string;
  id?: number;
  papel: string;
}

export interface UsuarioProfessorHorista {
  id: number;
  matricula: string;
  nome: string;
  cargo: string;
  situacao: string;
  email?: string;
  username?: string;
  area?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface UsuarioProfessorNaoVinculado {
  id: number;
  matricula?: string;
  nome?: string;
  cargo?: string;
  situacao?: string;
  email?: string;
  username?: string;
  area?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface UsuarioProfessorPrincipal {
  id: number;
  matricula: string;
  nome: string;
  cargo: string;
  situacao: string;
  email?: string;
  username?: string;
  area?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface UsuarioSolicitacao {
  id: number;
  matricula: string;
  cpf?: string;
  nome: string;
  tipo_id: number;
  email_pessoal: string;
  username_iag: string;
  email_iag: string;
  status_id: number;
  nacionalidade?: string;
  passaporte?: string;
  dt_solicitacao: Date;
  dt_criacao?: Date;
  empresa?: string;
  empresa_codigo?: string;
  cargo?: string;
  token?: string;
  nascimento?: Date;
  cep?: string;
  foto?: string;
  graduacao?: string;
  graduacao_ano?: number;
  endereco?: string;
  numero?: string;
  complemento?: string;
  pais?: string;
  estado?: string;
  cidade?: string;
  celular?: string;
  email_alternativo?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface UsuarioStatus {
  id: number;
  descricao: string;
  label: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
}

export interface UsuarioTelegram {
  id: number;
  chat_id: number;
  nome: string;
  username?: string;
  criado_por?: string;
  alterado_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
}

export interface UsuarioTipo {
  id: number;
  descricao: string;
  area: string;
  dominio: string;
  email_responsavel: string;
  container_ad: string;
  grupo_ad: string;
  script_path_ad: string;
  criado_por?: string;
  alterado_por?: string;
  excluido_por?: string;
  criado_em?: Date;
  alterado_em?: Date;
  excluido_em?: Date;
  situacao_inicial?: string;
}
