import database from "infra/database.js"

async function status(request, response) {
  const updateAT = new Date().toISOString()
  const versionPG = await database.query("SELECT version();")

  const pgVersion = versionPG.rows[0].version
  const versionNumber = pgVersion.match(/PostgreSQL ([\d.]+)/)[1];

  const databaseMaxConnectionsResult = await database.query("SHOW max_connections;")
  const databaseMaxConnectionsValue = databaseMaxConnectionsResult.rows[0].max_connections;

  const databaseOpenedConnectionResult = await database.query(
    "SELECT count(*)::integer FROM pg_stat_activity WHERE datname = 'neondb';"
  )
  const databaseOpenedConnectionValue = databaseOpenedConnectionResult.rows[0].count;

  console.log(databaseOpenedConnectionResult)

  response.status(200).json({
    update_At: updateAT,
    depemdencies: {
      database: {
        version: versionNumber,
        max_connection: parseInt(databaseMaxConnectionsValue),
        opened_connection: databaseOpenedConnectionValue,
      },
    },
  });
}

export default status;
