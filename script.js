const API_BASE_URL = "https://jsonplaceholder.typicode.com";

function fetchPosts() {
	const $heroTitle = $("#hero-title");
	const $heroPrice = $("#hero-price");

	if ($heroTitle.length === 0 || $heroPrice.length === 0) {
		return;
	}

	$.getJSON(`${API_BASE_URL}/posts`, { _limit: 1 }, function (posts) {
		const featuredPost = posts[0];
		if (featuredPost) {
			$heroTitle.text(`${featuredPost.title.split(" ")[0]} Sofa`);
			$heroPrice.text(`$${299 + featuredPost.id * 8}`);
		}
	});
}

function fetchCategories() {
	const $listContainer = $("#category-list");
	if ($listContainer.length === 0) return;

	$.getJSON(`${API_BASE_URL}/posts`, { _limit: 4 }, function (categories) {
		$listContainer.empty();

		const setActiveCategory = function (activeIndex) {
			const $items = $listContainer.find(".category-item");
			$items.each(function (index) {
				const $item = $(this);
				const $description = $item.find(".category-description");
				const isActive = index === activeIndex;

				$item.toggleClass("bg-lime-200", isActive);
				$item.toggleClass("shadow-sm", isActive);

				if ($description.length) {
					$description.toggleClass("hidden", !isActive);
				}
			});
		};

		categories.forEach(function (category, index) {
			const $item = $(
				`<button type="button" class="category-item block w-full rounded-xl px-6 py-5 text-left transition-colors duration-200">
					<h3 class="text-xl font-semibold text-gray-900">${category.title}</h3>
					<p class="category-description mt-2 text-sm text-gray-700 hidden">${category.body}</p>
				</button>`
			);

			$item.on("mouseenter focus", function () {
				setActiveCategory(index);
			});

			$listContainer.append($item);
		});

		if (categories.length > 0) {
			setActiveCategory(0);
		}
	});
}

function fetchBestSellerProducts() {
	const $track = $("#best-seller-track");
	if ($track.length === 0) return;
	const productImages = [
		{
			url: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=900&q=80",
			alt: "Green Sofa",
		},
		{
			url: "https://images.unsplash.com/photo-1519710884009-852671bdc684?auto=format&fit=crop&w=900&q=80",
			alt: "Und Chair",
		},
		{
			url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
			alt: "Orange Sofa",
		},
		{
			url: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80",
			alt: "Wood Table",
		},
		{
			url: "https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5?auto=format&fit=crop&w=900&q=80",
			alt: "Wall Shelves",
		},
	];

	$.getJSON(`${API_BASE_URL}/posts`, { _limit: productImages.length }, function (products) {
		$track.empty();

		productImages.forEach(function (img, index) {
			const product = products[index];

			const title = product ? product.title : "";
			const basePrice = 199;
			const step = 15;
			const priceValue = product ? basePrice + product.id * step : basePrice;

			const $card = $(
				`<div class="product-card group relative mt-12 h-80 w-56 cursor-pointer flex-shrink-0 overflow-hidden rounded-3xl bg-gray-700 shadow-lg transition-transform duration-300 ease-out hover:scale-110">
					<img src="${img.url}" alt="${img.alt}" class="h-full w-full object-cover" loading="lazy" />
					<div class="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/20 to-transparent p-6 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100">
						<span class="product-price mb-3 inline-block rounded-xl bg-white/80 px-4 py-2 text-sm font-semibold text-gray-900">$${priceValue}</span>
						<p class="product-name text-2xl font-semibold tracking-tight text-white">${title}</p>
					</div>
				</div>`
			);

			$track.append($card);
		});
	});
}

function renderCategoryPreviewImages() {
	const $container = $("#category-preview-images");
	if ($container.length === 0) return;

	const previews = [
		{
			wrapperClass:
				"overflow-hidden rounded-xl bg-gray-200 h-72 sm:h-[580px] sm:w-36 lg:w-44",
			url: "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=900&q=80",
			alt: "Living room set",
		},
		{
			wrapperClass:
				"overflow-hidden rounded-xl bg-gray-200 hidden h-72 sm:block sm:h-[580px] sm:w-36 lg:w-44",
			url: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=900&q=80",
			alt: "Bedroom set",
		},
		{
			wrapperClass:
				"overflow-hidden rounded-xl bg-gray-200 hidden h-72 sm:block sm:h-[580px] lg:w-70",
			url: "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1200&q=80",
			alt: "Home office",
		},
	];

	$container.empty();

	previews.forEach(function (item) {
		const $card = $(
			`<div class="${item.wrapperClass}">
				<img src="${item.url}" alt="${item.alt}" class="h-full w-full object-cover" loading="lazy" />
			</div>`
		);

		$container.append($card);
	});
}

$(function () {
	fetchPosts();
	fetchCategories();
	fetchBestSellerProducts();
	renderCategoryPreviewImages();

	const $track = $("#best-seller-track");
	const scrollStep = 260;

	$("#best-seller-prev").on("click", function () {
		if ($track.length === 0) return;
		$track.animate({ scrollLeft: $track.scrollLeft() - scrollStep }, 300);
	});

	$("#best-seller-next").on("click", function () {
		if ($track.length === 0) return;
		$track.animate({ scrollLeft: $track.scrollLeft() + scrollStep }, 300);
	});

	const openMobileMenu = function () {
		$("#mobile-menu").removeClass("translate-x-full").addClass("translate-x-0");
		$("#mobile-menu-overlay")
			.removeClass("opacity-0 pointer-events-none")
			.addClass("opacity-100 pointer-events-auto");
	};

	const closeMobileMenu = function () {
		$("#mobile-menu").addClass("translate-x-full").removeClass("translate-x-0");
		$("#mobile-menu-overlay")
			.addClass("opacity-0 pointer-events-none")
			.removeClass("opacity-100 pointer-events-auto");
	};

	$("#mobile-menu-toggle").on("click", function () {
		if ($("#mobile-menu").hasClass("translate-x-full")) {
			openMobileMenu();
		} else {
			closeMobileMenu();
		}
	});

	$("#mobile-menu-overlay, #mobile-menu-close").on("click", function () {
		closeMobileMenu();
	});

	if (window.AOS) {
		AOS.init({ duration: 800, once: true, offset: 80, easing: "ease-out" });
	}
});
