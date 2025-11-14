var express = require("express");
var router = express.Router();
const { body, validationResult } = require("express-validator");
const nodemailer = require("nodemailer");

// ROTA GET — abre o formulário
router.get("/", (req, res) => {
  res.render("pages/index", { msg: null });
});

// ROTA POST — envia o e-mail
router.post(
  "/enviar",
  [
    body("nome").isLength({ min: 2 }).withMessage("Nome inválido"),
    body("email").isEmail().withMessage("Email inválido"),
    body("telefone").isLength({ min: 8 }).withMessage("Telefone inválido"),
    body("mensagem").isLength({ min: 5 }).withMessage("Mensagem muito curta"),
  ],

  async (req, res) => {
    const erros = validationResult(req);

    if (!erros.isEmpty()) {
      return res.render("pages/index", {
        msg: "Falha na validação dos campos.",
      });
    }

    const { nome, email, telefone, assunto, mensagem } = req.body;

    // ⬇⬇⬇ TRANSPORTER COM TLS AJUSTADO ⬇⬇⬇
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: {
        rejectUnauthorized: false,
      }
    });
    // ⬆⬆⬆ FIM DA ALTERAÇÃO ⬆⬆⬆

    // CONTEÚDO DO EMAIL
    const mailOptions = {
      from: `"Formulário" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: `Contato: ${assunto || "Sem assunto"}`,
      html: `
        <h2>Novo Contato</h2>
        <p><b>Nome:</b> ${nome}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Telefone:</b> ${telefone}</p>
        <p><b>Assunto:</b> ${assunto}</p>
        <p><b>Mensagem:</b><br>${mensagem}</p>
      `,
    };

    // ENVIO DO EMAIL
    try {
      await transporter.sendMail(mailOptions);
      return res.render("pages/index", {
        msg: "Mensagem enviada com sucesso!",
      });
    } catch (error) {
      console.error("Erro ao enviar:", error);
      return res.render("pages/index", {
        msg: "Erro ao enviar mensagem.",
      });
    }
  }
);

module.exports = router;
