const menu = [
  {
    summary: 'Alocação de sala',
    details: [
      {
        link: 'sala-aula/alunos',
        text: 'Alunos'
      },
      {
        link: 'sala-aula/responsavel',
        text: 'Responsável'
      }
    ]
  }
];

export default defineEventHandler(async () => {
  return menu
})
