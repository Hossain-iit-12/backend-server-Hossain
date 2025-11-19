
const mysql = require('mysql2/promise');
const { PrismaClient } = require('@prisma/client');

const db = new PrismaClient();

module.exports = db;
