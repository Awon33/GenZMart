const sql = require('msnodesqlv8');

const connectionString = "server=.;Database=GenZMart;Trusted_Connection=Yes;Driver={ODBC Driver 17 for SQL Server}";

const queryDatabase = (query, callback) => {
  sql.query(connectionString, query, (err, rows) => {
    if (err) {
      console.error("Query failed:", err);
      callback(err, null);
    } else {
      console.log("Query succeeded, rows:", rows);
      callback(null, rows);
    }
  });
};

module.exports = queryDatabase;
