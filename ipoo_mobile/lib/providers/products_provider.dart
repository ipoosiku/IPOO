import 'package:get/get.dart';
import 'package:logger/logger.dart';
import '../models/product_model.dart';
import '../services/api_service.dart';

class ProductsProvider extends GetxController {
  final apiService = ApiService.instance;
  final logger = Logger();

  // Observable states
  final isLoading = false.obs;
  final products = <Product>[].obs;
  final categories = <Category>[].obs;
  final filteredProducts = <Product>[].obs;
  final selectedCategory = Rxn<String>();
  final searchQuery = ''.obs;
  final productsError = Rxn<String>();

  // Pagination
  final currentPage = 1.obs;
  final totalPages = 1.obs;
  final itemsPerPage = 20.obs;

  @override
  void onInit() {
    super.onInit();
    loadProducts();
    loadCategories();
  }

  // Load all products
  Future<void> loadProducts({int page = 1}) async {
    try {
      isLoading.value = true;
      productsError.value = null;

      final response = await apiService.getProducts(page, itemsPerPage.value);
      
      final productsList = (response['data'] as List)
          .map((p) => Product.fromJson(p))
          .toList();

      products.value = productsList;
      filteredProducts.value = productsList;
      currentPage.value = page;
      totalPages.value = response['totalPages'] ?? 1;

      logger.i('Loaded ${productsList.length} products');
    } catch (e) {
      productsError.value = 'Failed to load products: $e';
      logger.e('Load products error: $e');
    } finally {
      isLoading.value = false;
    }
  }

  // Load categories
  Future<void> loadCategories() async {
    try {
      final response = await apiService.getCategories();
      
      final categoriesList = (response['data'] as List)
          .map((c) => Category.fromJson(c))
          .toList();

      categories.value = categoriesList;
      logger.i('Loaded ${categoriesList.length} categories');
    } catch (e) {
      logger.e('Load categories error: $e');
    }
  }

  // Get products by category
  Future<void> filterByCategory(String? categoryName) async {
    try {
      selectedCategory.value = categoryName;
      
      if (categoryName == null || categoryName.isEmpty) {
        filteredProducts.value = products;
        return;
      }

      isLoading.value = true;
      productsError.value = null;

      final response = await apiService.getProductsByCategory(categoryName);
      
      final filtered = (response['data'] as List)
          .map((p) => Product.fromJson(p))
          .toList();

      filteredProducts.value = filtered;
      logger.i('Filtered ${filtered.length} products by category: $categoryName');
    } catch (e) {
      productsError.value = 'Failed to filter products: $e';
      logger.e('Filter error: $e');
    } finally {
      isLoading.value = false;
    }
  }

  // Search products
  Future<void> searchProducts(String query) async {
    try {
      searchQuery.value = query;
      
      if (query.isEmpty) {
        filteredProducts.value = products;
        return;
      }

      isLoading.value = true;
      productsError.value = null;

      final response = await apiService.searchProducts(query);
      
      final results = (response['data'] as List)
          .map((p) => Product.fromJson(p))
          .toList();

      filteredProducts.value = results;
      logger.i('Found ${results.length} products matching: $query');
    } catch (e) {
      productsError.value = 'Search failed: $e';
      logger.e('Search error: $e');
    } finally {
      isLoading.value = false;
    }
  }

  // Get single product
  Future<Product?> getProductDetail(int productId) async {
    try {
      final response = await apiService.getProductDetail(productId);
      return Product.fromJson(response['data']);
    } catch (e) {
      logger.e('Get product detail error: $e');
      return null;
    }
  }

  // Filter by multiple criteria
  void filterProducts({
    String? category,
    String? brand,
    double? minPrice,
    double? maxPrice,
  }) {
    var filtered = products.toList();

    if (category != null && category.isNotEmpty) {
      filtered = filtered.where((p) => p.category == category).toList();
    }

    if (brand != null && brand.isNotEmpty) {
      filtered = filtered.where((p) => p.brand == brand).toList();
    }

    if (minPrice != null) {
      filtered = filtered.where((p) => p.price >= minPrice).toList();
    }

    if (maxPrice != null) {
      filtered = filtered.where((p) => p.price <= maxPrice).toList();
    }

    filteredProducts.value = filtered;
  }

  // Get unique brands
  List<String> getBrands() {
    final brands = <String>{};
    for (var product in products) {
      brands.add(product.brand);
    }
    return brands.toList()..sort();
  }

  // Get price range
  Map<String, double> getPriceRange() {
    if (products.isEmpty) {
      return {'min': 0, 'max': 0};
    }

    double min = products.first.price;
    double max = products.first.price;

    for (var product in products) {
      if (product.price < min) min = product.price;
      if (product.price > max) max = product.price;
    }

    return {'min': min, 'max': max};
  }

  // Clear error
  void clearError() => productsError.value = null;

  // Reset filters
  void resetFilters() {
    selectedCategory.value = null;
    searchQuery.value = '';
    filteredProducts.value = products;
  }
}
