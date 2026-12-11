// 日本時間（UTC+9）では、日付をUTCとして解釈する誤りがあっても日付がずれず、テストで見つからない
module.exports = () => {
  process.env.TZ = 'America/Los_Angeles';
};
