export function paginate(items, page = 1, perPage = 10) {
  const totalPages = Math.ceil(items.length / perPage);
  const start = (page - 1) * perPage;
  const end = start + perPage;

  return {
    page,
    perPage,
    totalPages,
    data: items.slice(start, end)
  };
}
