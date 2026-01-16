class Product {
  final int id;
  final String name;
  final String brand;
  final String category;
  final double cost;
  final double price;
  final String weight;
  final String image;
  final String sku;

  Product({
    required this.id,
    required this.name,
    required this.brand,
    required this.category,
    required this.cost,
    required this.price,
    required this.weight,
    required this.image,
    required this.sku,
  });

  double get profit => price - cost;
  double get margin => (profit / cost) * 100;

  factory Product.fromJson(Map<String, dynamic> json) {
    return Product(
      id: json['id'],
      name: json['name'],
      brand: json['brand'],
      category: json['category'],
      cost: (json['cost'] as num).toDouble(),
      price: (json['price'] as num).toDouble(),
      weight: json['weight'],
      image: json['image'] ?? '',
      sku: json['sku'],
    );
  }

  Map<String, dynamic> toJson() => {
    'id': id,
    'name': name,
    'brand': brand,
    'category': category,
    'cost': cost,
    'price': price,
    'weight': weight,
    'image': image,
    'sku': sku,
  };
}

class Category {
  final int id;
  final String name;
  final String slug;
  final String icon;

  Category({
    required this.id,
    required this.name,
    required this.slug,
    required this.icon,
  });

  factory Category.fromJson(Map<String, dynamic> json) {
    return Category(
      id: json['id'],
      name: json['name'],
      slug: json['slug'],
      icon: json['icon'] ?? '📦',
    );
  }
}
