/// <reference path="../pb_data/types.d.ts" />
/**
 * Correção de segurança: apenas administradores autenticados podem criar
 * categorias. Antes, a regra de criação era vazia (pública), permitindo que
 * visitantes anônimos criassem categorias pela API.
 */
migrate(
  (app) => {
    const col = app.findCollectionByNameOrId('categories')
    col.createRule = '@collection.admins.user ?= @request.auth.id'
    app.save(col)
  },
  (app) => {
    // Reversão restritiva: sem criação pública; apenas superusuários.
    const col = app.findCollectionByNameOrId('categories')
    col.createRule = null
    app.save(col)
  },
)
