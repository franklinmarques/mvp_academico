export interface AcademicoArea {
  id: number
  nome: string
  criado_por?: string
  alterado_por?: string
  excluido_por?: string
  criado_em?: Date
  alterado_em?: Date
  excluido_em?: Date
}

export interface AcademicoAvaliacao {
  id: number
  avaliar: string
  ingles: string
  status?: string
  justificativa?: string
  meio: string
  entrevista_id: number
  inscricao_id: number
  processo_selecao_id?: number
  criado_por?: string
  alterado_por?: string
  criado_em?: Date
  alterado_em?: Date
}

export interface AcademicoCandidato {
  id: number
  cpf?: number
  nome: string
  nome_certificado?: string
  residencial?: string
  comercial?: string
  celular?: string
  email: string
  skype?: string
  linkedin?: string
  como_chegou?: string
  como_chegou_outros?: string
  rg?: string
  nascimento?: Date
  sexo?: string
  nacionalidade?: string
  mae?: string
  estado_civil?: string
  passaporte?: string
  arquivo_curriculo?: string
  arquivo_teste_admissao?: string
  arquivo_historico?: string
  arquivo_historico_iag?: string
  arquivo_historico_puc?: string
  arquivo_historico_convenio?: string
  arquivo_historico_funcionario?: string
  contato_preferencial?: string
  outros_cursos?: string
  publicacoes_academicas?: string
  motivos?: string
  concordo_cronograma?: string
  dt_atualizacao?: Date
  dt_cadastro: Date
  area_conhecimento?: string
  criado_por?: string
  alterado_por?: string
  excluido_por?: string
  criado_em?: Date
  alterado_em?: Date
  excluido_em?: Date
  funcionario_puc?: string
  funcionario_convenio?: string
  ex_aluno_iag?: string
  ex_aluno_puc?: string
  puc_conclusao?: string
  iag_conclusao?: string
}

export interface AcademicoContato {
  id: number
  inscricao_id: number
  status?: string
  motivo?: string
  nota?: string
  criado_por?: string
  alterado_por?: string
  criado_em?: Date
  alterado_em?: Date
}

export interface AcademicoCurso {
  id: number
  tipo_id: number
  codigo: string
  nome: string
  cne_num?: string
  data_resolucao?: Date
  aprovacao_cep?: string
  status: string
  criado_por?: string
  criado_em?: Date
  alterado_por?: string
  alterado_em?: Date
  excluido_por?: string
  excluido_em?: Date
  slug: string
}

export interface AcademicoCursoCoordenadorAcademico {
  curso_id: number
  professor_id: number
}

export interface AcademicoCursoCoordenadorExecutivo {
  curso_id: number
  professor_id: number
}

export interface AcademicoCursoCorpoDocente {
  curso_id: number
  professor_id: number
}

export interface AcademicoCursoDocumentacao {
  curso_id: number
  documentacao_id: number
}

export interface AcademicoCursoSecretaria {
  curso_id: number
  matricula: string
}

export interface AcademicoCursoTipo {
  id: number
  area_id: number
  nome: string
  modalidade: string
  email?: string
  view?: string
  criado_por?: string
  criado_em?: Date
  alterado_por?: string
  alterado_em?: Date
  excluido_por?: string
  excluido_em?: Date
}

export interface AcademicoCursoTurno {
  curso_id: number
  turno_id: number
}

export interface AcademicoDisciplina {
  id: number
  tipo_curso_id: number
  codigo: string
  nome: string
  tema?: string
  carga_horaria?: number
  ementa?: string
  status?: string
  criado_por?: string
  alterado_por?: string
  excluido_por?: string
  criado_em?: Date
  alterado_em?: Date
  excluido_em?: Date
}

export interface AcademicoDocumentacao {
  id: number
  nome: string
  criado_por?: string
  criado_em?: Date
  alterado_por?: string
  alterado_em?: Date
  excluido_por?: string
  excluido_em?: Date
}

export interface AcademicoEdicao {
  id: number
  nome: string
  criado_por?: string
  alterado_por?: string
  criado_em?: Date
  alterado_em?: Date
}

export interface AcademicoEmpresa {
  id: number
  nome?: string
  fantasia?: string
  cnpj?: string
  inscricao_estadual?: string
  inscricao_municipal?: string
  cep?: string
  endereco?: string
  numero?: string
  complemento?: string
  bairro?: string
  cidade?: string
  estado?: string
  email?: string
  telefone?: string
  obs?: string
  status?: string
  criado_por?: string
  criado_em?: Date
  alterado_por?: string
  alterado_em?: Date
}

export interface AcademicoEncaminhamento {
  id: number
  inscricao_id: number
  professor_id: number
  curso_id: number
  justificativa: string
  criado_por?: string
  alterado_por?: string
  criado_em?: Date
  alterado_em?: Date
}

export interface AcademicoEndereco {
  id: number
  tipo: string
  rua: string
  numero: string
  bairro: string
  cidade: string
  estado: string
  pais?: string
  cep: string
  complemento?: string
  candidato_id: number
  criado_por?: string
  alterado_por?: string
  criado_em?: Date
  alterado_em?: Date
}

export interface AcademicoEntrevista {
  id: number
  inscricao_id: number
  horario_professor_id: number
  entrevista_meio?: string
  criado_por?: string
  alterado_por?: string
  criado_em?: Date
  alterado_em?: Date
}

export interface AcademicoExperiencia {
  id: number
  empresa: string
  cargo: string
  area_atuacao?: string
  descricao?: string
  inicio?: Date
  termino?: Date
  tempo?: string
  candidato_id: number
  criado_por?: string
  alterado_por?: string
  criado_em?: Date
  alterado_em?: Date
}

export interface AcademicoFaleCoordenador {
  id: number
  nome?: string
  email?: string
  telefone?: string
  mensagem?: string
  criado_por?: string
  alterado_por?: string
  criado_em?: Date
  alterado_em?: Date
  meio_entrevista?: string
  horario_professor_id: number
}

export interface AcademicoFeriado {
  id: number
  feriado: string
  data: Date
  criado_por?: string
  alterado_por?: string
  criado_em?: Date
  alterado_em?: Date
}

export interface AcademicoFormacao {
  id: number
  curso: string
  nivel?: string
  instituicao: string
  area_conhecimento?: string
  ano_conclusao?: number
  candidato_id: number
  criado_por?: string
  alterado_por?: string
  criado_em?: Date
  alterado_em?: Date
}

export interface AcademicoHorarioProfessor {
  id: number
  inicio?: Date
  termino?: Date
  professor_id: number
  horario_tipo_id: number
  horario_transferido: number
  criado_por?: string
  alterado_por?: string
  excluido_por?: string
  criado_em?: Date
  alterado_em?: Date
  excluido_em?: Date
}

export interface AcademicoHorarioTipo {
  id: number
  nome: string
  criado_por?: string
  alterado_por?: string
  excluido_por?: string
  criado_em?: Date
  alterado_em?: Date
  excluido_em?: Date
}

export interface AdminMenu {
  id: number
  name: string
  name_unique: string
  parent?: number
  route?: string
  permission?: string
  order?: number
  data: Date
  criado_por?: string
  alterado_por?: string
  criado_em?: Date
  alterado_em?: Date
}

export interface Responsavel {
  id: number,
  nome: string,
  prioridade: number,
  created_by?: string,
  updated_by?: string,
  created_at?: Date,
  updated_at?: Date,
}

