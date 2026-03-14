<!-- Document Form Page -->
<script>
	import { documentForm } from '$lib/stores.js';
	import { goto } from '$app/navigation';

	let nationality = '';
	let caseType = '';
	let error = '';

	const nationalities = [
		'India',
		'Pakistan',
		'Bangladesh',
		'Nepal',
		'China',
		'Sri Lanka',
		'Afghanistan',
		'Myanmar',
		'Thailand',
		'Vietnam',
		'Malaysia',
		'Singapore',
		'Indonesia',
		'Philippines',
		'Other'
	];

	const caseTypes = ['Tourist', 'Business', 'Transit', 'Refugee', 'Student', 'Trade'];

	const handleSubmit = () => {
		error = '';

		if (!nationality) {
			error = 'Please select a nationality';
			return;
		}

		if (!caseType) {
			error = 'Please select a case type';
			return;
		}

		// Store selections
		documentForm.set({
			nationality,
			caseType
		});

		// Redirect to document checklist
		goto('/document-checklist');
	};

	const handleKeyPress = (event) => {
		if (event.key === 'Enter') {
			handleSubmit();
		}
	};
</script>

<div class="px-6 py-8 md:px-12 min-h-screen flex items-center justify-center">
	<div class="w-full max-w-2xl">
		<!-- Header -->
		<div class="mb-8">
			<h1 class="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Traveler Information</h1>
			<p class="text-gray-600 text-lg">
				Provide your details to get the list of required documents for your border crossing.
			</p>
		</div>

		<!-- Form Card -->
		<div class="card p-8 md:p-10">
			<form on:submit|preventDefault={handleSubmit} class="space-y-6">
				<!-- Nationality Dropdown -->
				<div>
					<label for="nationality" class="block text-sm font-semibold text-gray-900 mb-3">
						Nationality <span class="text-red-600">*</span>
					</label>
					<select
						id="nationality"
						bind:value={nationality}
						on:keypress={handleKeyPress}
						class="input-field appearance-none bg-white pr-10 cursor-pointer"
						style="background-image: url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22currentColor%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22><polyline points=%2218 15 12 9 6 15%22></polyline></svg>'); background-repeat: no-repeat; background-position: right 10px center; background-size: 20px;"
					>
						<option value="">-- Select Nationality --</option>
						{#each nationalities as nation}
							<option value={nation}>{nation}</option>
						{/each}
					</select>
				</div>

				<!-- Case Type Dropdown -->
				<div>
					<label for="caseType" class="block text-sm font-semibold text-gray-900 mb-3">
						Travel Purpose <span class="text-red-600">*</span>
					</label>
					<select
						id="caseType"
						bind:value={caseType}
						on:keypress={handleKeyPress}
						class="input-field appearance-none bg-white pr-10 cursor-pointer"
						style="background-image: url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22currentColor%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22><polyline points=%2218 15 12 9 6 15%22></polyline></svg>'); background-repeat: no-repeat; background-position: right 10px center; background-size: 20px;"
					>
						<option value="">-- Select Travel Purpose --</option>
						{#each caseTypes as type}
							<option value={type}>{type}</option>
						{/each}
					</select>
				</div>

				<!-- Error Message -->
				{#if error}
					<div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg text-sm animate-pulse">
						{error}
					</div>
				{/if}

				<!-- Info Box -->
				<div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
					<p class="text-sm text-blue-900">
						<strong>ℹ️ Note:</strong> Based on your nationality and travel purpose, we'll show you the specific documents
						required for your border crossing. Some documents may be optional.
					</p>
				</div>

				<!-- Submit Button -->
				<button type="submit" class="w-full btn-primary py-3 text-lg font-semibold">
					Proceed to Document Checklist
				</button>
			</form>

			<!-- Help Text -->
			<div class="mt-8 pt-6 border-t border-gray-200">
				<p class="text-xs text-gray-500 text-center">
					Make sure to have all your documents ready before proceeding. You'll be able to upload and validate them in the
					next step.
				</p>
			</div>
		</div>
	</div>
</div>

<style>
	select {
		padding-right: 2.5rem;
	}
</style>
