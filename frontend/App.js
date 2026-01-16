import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, ActivityIndicator } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

import { useAuth } from './src/context/AuthContext';
import { AuthProvider } from './src/context/AuthContext';
import { CartProvider } from './src/context/CartContext';

// Screens
import SplashScreen from './src/screens/SplashScreen';
import LoginScreen from './src/screens/auth/LoginScreen';
import HomeScreen from './src/screens/main/HomeScreen';
import ProductsScreen from './src/screens/main/ProductsScreen';
import CartScreen from './src/screens/main/CartScreen';
import CheckoutScreen from './src/screens/main/CheckoutScreen';
import OrderConfirmationScreen from './src/screens/main/OrderConfirmationScreen';
import ProductDetailsScreen from './src/screens/main/ProductDetailsScreen';
import MyOrdersScreen from './src/screens/main/MyOrdersScreen';
import OrderDetailsScreen from './src/screens/main/OrderDetailsScreen';
import ProfileScreen from './src/screens/main/ProfileScreen';

// Theme
import { colors } from './src/theme/colors';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const AuthStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animationEnabled: true,
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
    </Stack.Navigator>
  );
};

// Home Stack - Categories
const HomeStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animationEnabled: true,
      }}
    >
      <Stack.Screen 
        name="HomeScreen" 
        component={HomeScreen} 
        options={{ title: 'Home' }}
      />
      <Stack.Screen 
        name="ProductDetails" 
        component={ProductDetailsScreen}
        options={{
          animationEnabled: true,
          cardStyle: { backgroundColor: '#fff' }
        }}
      />
    </Stack.Navigator>
  );
};

// Products Stack - All Products
const ProductsStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animationEnabled: true,
      }}
    >
      <Stack.Screen 
        name="ProductsScreen" 
        component={ProductsScreen} 
        options={{ title: 'Products' }}
      />
      <Stack.Screen 
        name="ProductDetails" 
        component={ProductDetailsScreen}
        options={{
          animationEnabled: true,
          cardStyle: { backgroundColor: '#fff' }
        }}
      />
    </Stack.Navigator>
  );
};

// Cart Stack - Shopping Cart & Checkout
const CartStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animationEnabled: true,
      }}
    >
      <Stack.Screen 
        name="CartScreen" 
        component={CartScreen}
        options={{ title: 'Cart' }}
      />
      <Stack.Screen 
        name="Checkout" 
        component={CheckoutScreen}
        options={{ animationEnabled: true }}
      />
      <Stack.Screen 
        name="OrderConfirmation" 
        component={OrderConfirmationScreen}
        options={{
          animationEnabled: true,
          gestureEnabled: false
        }}
      />
    </Stack.Navigator>
  );
};

// Orders Stack - Order history and tracking
const OrdersStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animationEnabled: true,
      }}
    >
      <Stack.Screen 
        name="MyOrdersScreen" 
        component={MyOrdersScreen}
        options={{ title: 'My Orders' }}
      />
      <Stack.Screen 
        name="OrderDetails" 
        component={OrderDetailsScreen}
        options={{ animationEnabled: true }}
      />
    </Stack.Navigator>
  );
};

// Profile Stack
const ProfileStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animationEnabled: true,
      }}
    >
      <Stack.Screen 
        name="ProfileScreen" 
        component={ProfileScreen}
        options={{ title: 'My Profile' }}
      />
    </Stack.Navigator>
  );
};

// Menu Stack (same as Profile for now)
const MenuStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animationEnabled: true,
      }}
    >
      <Stack.Screen 
        name="MenuScreen" 
        component={ProfileScreen}
        options={{ title: 'Menu' }}
      />
    </Stack.Navigator>
  );
};

// Main App Stack - Tab navigator with all sections
const MainAppStack = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home';
          } else if (route.name === 'Products') {
            iconName = focused ? 'category' : 'category';
          } else if (route.name === 'Cart') {
            iconName = focused ? 'shopping-cart' : 'shopping-cart';
          } else if (route.name === 'More') {
            iconName = focused ? 'more-vert' : 'more-vert';
          }

          return <MaterialIcons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: 'white',
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: 60,
          paddingBottom: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          marginTop: 4,
          fontWeight: '600',
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeStack}
        options={{
          tabBarLabel: 'Home',
        }}
      />
      <Tab.Screen
        name="Products"
        component={ProductsStack}
        options={{
          tabBarLabel: 'Products',
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartStack}
        options={{
          tabBarLabel: 'Cart',
        }}
      />
      <Tab.Screen
        name="More"
        component={MenuStack}
        options={{
          tabBarLabel: 'More',
        }}
      />
    </Tab.Navigator>
  );
};

const RootNavigator = () => {
    const { isAuthenticated, isLoading } = useAuth();

    // TEMPORARILY DISABLE AUTHENTICATION - REMOVE THIS LINE TO RE-ENABLE
    const bypassAuth = true;

    if (isLoading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FF6B00' }}>
                <ActivityIndicator size="large" color="white" />
            </View>
        );
    }

    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            {(!isAuthenticated && !bypassAuth) ? (
                <>
                    <Stack.Screen
                        name="Splash"
                        component={SplashScreen}
                        options={{ animationEnabled: false }}
                    />
                    <Stack.Screen
                        name="Auth"
                        component={AuthStack}
                        options={{ animationEnabled: false }}
                    />
                </>
            ) : (
                <Stack.Screen
                    name="MainApp"
                    component={MainAppStack}
                    options={{ animationEnabled: false }}
                />
            )}
        </Stack.Navigator>
    );
};

const App = () => {
    return (
        <AuthProvider>
            <CartProvider>
                <NavigationContainer>
                    <RootNavigator />
                </NavigationContainer>
            </CartProvider>
        </AuthProvider>
    );
};

export default App;
