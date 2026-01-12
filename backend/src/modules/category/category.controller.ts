@Get()
findByNav(@Query('nav') nav: string) {
  return this.repo.find({ relations: ['navigation'], where: { navigation: { slug: nav } } });
}
