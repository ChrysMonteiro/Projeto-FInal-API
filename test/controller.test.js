import { expect } from 'chai';
import sinon from 'sinon';
import * as produtoController from '../src/controllers/produtoController.js';

describe('Testes de Controller (unitários) - produtoController', function() {
  it('listProdutos deve chamar res.json com um array', function() {
    const res = { json: sinon.spy() };
    produtoController.listProdutos({}, res);
    expect(res.json.calledOnce).to.be.true;
    const arg = res.json.getCall(0).args[0];
    expect(Array.isArray(arg)).to.be.true;
  });

  it('createProduto deve retornar 400 em caso de dados inválidos', function() {
    const req = { body: { nome: null } };
    const res = { status: sinon.stub().returnsThis(), json: sinon.spy() };
    produtoController.createProduto(req, res);
    expect(res.status.calledWith(400)).to.be.true;
  });
});
