import express from "express";
import {
  listarProfessores,
  buscarProfessorPorId,
  listarTurmasProfessor,
  atualizarProfessor,
  adicionarTurma,
  listarPorDepartamento,
  removerProfessor
} from "../controllers/professoresController.js";

const router = express.Router();

router.get("/", listarProfessores);
router.get("/:id", buscarProfessorPorId);
router.get("/:id/turmas", listarTurmasProfessor);
router.put("/:id", atualizarProfessor);
router.post("/:id/turmas", adicionarTurma);
router.get("/departamento/:departamento", listarPorDepartamento);
router.delete("/:id", removerProfessor);

export default router;
