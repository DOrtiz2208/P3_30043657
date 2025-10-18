var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/**
 * @openapi
 * /about:
 *   get:
 *     summary: Información del autor en formato JSend
 *     description: Devuelve un objeto con nombre completo, cédula y sección dentro del campo `data` siguiendo el estándar JSend.
 *     responses:
 *       200:
 *         description: Respuesta exitosa con objeto JSend
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: object
 *                   properties:
 *                     nombreCompleto:
 *                       type: string
 *                       example: Tu Nombre
 *                     cedula:
 *                       type: string
 *                       example: Tu Cédula
 *                     seccion:
 *                       type: string
 *                       example: Tu Sección
 */
router.get('/about', function(req, res, next) {
  res.json({
    status: 'success',
    data: {
      nombreCompleto: 'Daniel Eduardo Ortiz Moronta',
      cedula: 'v-30043657',
      seccion: '1'
    }
  });
});

/**
 * @openapi
 * /ping:
 *   get:
 *     summary: Verificación de estado (health check)
 *     description: Responde con 200 OK y cuerpo vacío para verificar que el servidor está disponible.
 *     responses:
 *       200:
 *         description: OK (sin contenido en el cuerpo)
 */
router.get('/ping', function(req, res, next) {
  res.status(200).end();
});

module.exports = router;
