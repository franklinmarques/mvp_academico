export interface AcademicoArea {
  id: number
  nome: string
  criado_por?: string
  alterado_por?: string
  criado_em?: Date
  alterado_em?: Date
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
