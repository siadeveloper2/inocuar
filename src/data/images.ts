export function imageSrcSet(source: string) {
  if (!source.startsWith('/images/') || !source.endsWith('.webp')) return undefined;
  return [640, 960]
    .map((width) => `${source.replace(/\.webp$/, `-${width}.webp`)} ${width}w`)
    .join(', ');
}
