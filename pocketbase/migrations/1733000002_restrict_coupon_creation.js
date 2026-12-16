/// <reference path="../pb_data/types.d.ts" />
/**
 * Correção de segurança: apenas administradores autenticados podem criar
 * cupons de desconto. Antes, a regra de criação era vazia (pública), permitindo
 * que visitantes anônimos criassem cupons pela API.
 */
migrate(
  (app) => {
    const col = app.findCollectionByNameOrId('coupons')
    col.createRule = '@collection.admins.user ?= @request.auth.id'
    app.save(col)
  },
  (app) => {
    // Reversão restritiva: sem criação pública; apenas superusuários.
    const col = app.findCollectionByNameOrId('coupons')
    col.createRule = null
    app.save(col)
  },
)
