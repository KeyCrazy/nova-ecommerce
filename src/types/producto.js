/**
 * @typedef {Object} Producto
 * @property {number} id
 * @property {string} title
 * @property {string} description
 * @property {string} category
 * @property {number} price
 * @property {number} rating
 * @property {number} stock
 * @property {string} [brand]
 * @property {string} thumbnail
 * @property {string[]} images
 */

/**
 * @typedef {Object} RespuestaPaginada
 * @property {Producto[]} products
 * @property {number} total
 * @property {number} skip
 * @property {number} limit
 */

export {};