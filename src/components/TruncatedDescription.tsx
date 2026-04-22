export const TruncatedDescription = (description: string, length: number) =>
  description?.length > length
    ? `${description.slice(0, length)}...`
    : description;
