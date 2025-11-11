import { professores } from "../data/professores.js";

export const listarProfessores = (req, res) => {
  res.json(professores);
};

export const buscarProfessorPorId = (req, res) => {
  const { id } = req.params;
  const professor = professores.find(p => p.id === id);
  professor ? res.json(professor) : res.status(404).json({ mensagem: "Id não existente" });
};

export const listarTurmasProfessor = (req, res) => {
  const { id } = req.params;
  const professor = professores.find(p => p.id === id);
  professor ? res.json(professor.turmas) : res.status(404).json({ mensagem: "Id não existente" });
};

export const atualizarProfessor = (req, res) => {
  const { id } = req.params;
  const { nome, idade, departamento } = req.body;
  const professor = professores.find(p => p.id === id);

  if (!professor) return res.status(404).json({ mensagem: "Id não existente" });

  if (nome) professor.nome = nome;
  if (idade) professor.idade = idade;
  if (departamento) professor.departamento = departamento;

  res.json({ mensagem: "Professor atualizado com sucesso", professor });
};

export const adicionarTurma = (req, res) => {
  const { id } = req.params;
  const { codigo, disciplina, alunos } = req.body;

  const professor = professores.find(p => p.id === id);
  if (!professor) return res.status(404).json({ mensagem: "Id não existente" });

  professor.turmas.push({ codigo, disciplina, alunos });
  res.json({ mensagem: "Turma adicionada com sucesso", professor });
};

export const listarPorDepartamento = (req, res) => {
  const { departamento } = req.params;
  const resultado = professores.filter(p => p.departamento.toLowerCase() === departamento.toLowerCase());
  resultado.length ? res.json(resultado) : res.status(404).json({ mensagem: "Nenhum professor encontrado nesse departamento" });
};

export const removerProfessor = (req, res) => {
  const { id } = req.params;
  const index = professores.findIndex(p => p.id === id);

  if (index === -1) return res.status(404).json({ mensagem: "Id não existente" });

  professores.splice(index, 1);
  res.json({ mensagem: "Professor removido com sucesso" });
};
