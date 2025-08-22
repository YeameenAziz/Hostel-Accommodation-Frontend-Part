import Layout from "../components/layout";

export default function MealInfo() {
  return (
    <Layout>
      <div
        className="flex min-h-screen bg-gray-900 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://img.freepik.com/premium-photo/dormitory-facilities-bedroom-professional-photography_925376-46618.jpg?w=1380')",
        }}
      >
        <div className="max-w-3xl mx-auto text-center mt-12 bg-gray-900 bg-opacity-75 p-8 rounded-lg font-sans">
          <h1 className="text-5xl font-bold mb-6">Meal Information</h1>
          <p className="text-lg text-gray-300 mb-4">
            We provide the best foods to students, ensuring a diverse and nutritious menu every day. Please note that meal options may vary.
          </p>
          <p className="text-lg text-gray-300 mb-4 font-semibold">
            While we strive to maintain a consistent menu, some meals may be subject to change by the desire of individual student.
          </p>
          <div className="mt-6 text-left text-lg text-gray-400">
            <h2 className="text-3xl font-semibold text-gray-200 mb-4">🍳 Breakfast:</h2>
            <ul className="space-y-2">
              <li>2 parathas</li>
              <li>100 grams chicken curry</li>
              <li>Vegetables vaji</li>
              <li>Salad & 1 milk tea</li>
              <li>Eggs & Toast</li>
            </ul>
            <h2 className="text-3xl font-semibold text-gray-200 mt-8 mb-4">🍛 Lunch:</h2>
            <ul className="space-y-2">
              <li>3 cups of rice</li>
              <li>Moshur daal</li>
              <li>2 pieces of tilapia fish</li>
              <li>Salad</li>
              <li>Chicken curry</li>
              <li>Vegetable soup</li>
            </ul>
            <h2 className="text-3xl font-semibold text-gray-200 mt-8 mb-4">🍲 Dinner:</h2>
            <ul className="space-y-2">
              <li>2 ruti or 2 cups of rice (any one)</li>
              <li>Mixed vegetables</li>
              <li>Moong daal</li>
              <li>Grilled fish</li>
              <li>Chapati with curry</li>
            </ul>
            <h2 className="text-3xl font-semibold text-gray-200 mt-8 mb-4">🍪 Evening Snacks:</h2>
            <ul className="space-y-2">
              <li>Sandwiches</li>
              <li>Fruit salad</li>
              <li>Tea or coffee</li>
              <li>Biscuits</li>
              <li>Pastries</li>
            </ul>
          </div>
        </div>
      </div>
    </Layout>
  );
}
