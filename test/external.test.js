import chai from 'chai';
import request from 'supertest';
import app from '../src/app.js';
const expect = chai.expect;

describe('Testes externos - Autenticação + Produtos', function() {
  let token;

  it('POST /auth/login deve retornar um token', async function() {
    const res = await request(app)
      .post('/auth/login')
      .send({ username: 'aluno', password: 'senha123' })
      .expect(200);
    expect(res.body).to.have.property('token');
    token = res.body.token;
  });

  it('GET /produtos deve retornar 401 sem token', async function() {
    await request(app).get('/produtos').expect(401);
  });

  it('GET /produtos deve retornar a lista com token', async function() {
    const res = await request(app)
      .get('/produtos')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    expect(res.body).to.be.an('array');
  });
});
