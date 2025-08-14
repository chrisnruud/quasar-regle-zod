<script setup lang="ts">
import { useCustomerValidation } from '../common/validation/use-customer-validation';
import { reactive } from 'vue';
import type { Dto } from 'src/schema';

const customer = reactive<Dto>({
  contactPersons: [],
});

const {
  validateField,
  getContactPersonNameConfig,
  getContactPersonEmailConfig,
  getContactPersonPhoneConfig,
} = useCustomerValidation(customer);

const addContact = () => {
  customer.contactPersons.push({
    name: '',
    email: '',
    phone: '',
  });
};

const removeContact = (index: number) => {
  if (index !== -1 && customer.contactPersons && customer.contactPersons.length > index) {
    customer.contactPersons.splice(index, 1);
  }
};

const labelPerson = 'Name *';
const labelEmail = 'Email *';
const labelPhone = 'Phone *';
</script>

<template>
  <div>
    <div v-for="(contact, index) in customer.contactPersons" :key="index" class="row">
      <div class="col-lg-3 col-md-4 col-sm-6 q-pr-md">
        <q-input
          v-model="contact.name"
          :label="labelPerson"
          dense
          v-bind="getContactPersonNameConfig(index)"
          @blur="validateField(`contactPersons.${index}.name`)"
        />
      </div>
      <div class="col-lg-3 col-md-4 col-sm-6 q-pr-md">
        <q-input
          v-model="contact.email"
          :label="labelEmail"
          dense
          v-bind="getContactPersonEmailConfig(index)"
          @blur="validateField(`contactPersons.${index}.email`)"
        />
      </div>
      <div class="col-lg-3 col-md-4 col-sm-6">
        <q-input
          v-model="contact.phone"
          :label="labelPhone"
          dense
          v-bind="getContactPersonPhoneConfig(index)"
          @blur="validateField(`contactPersons.${index}.phone`)"
        />
      </div>
      <div class="col-lg-2 col-md-2 col-sm-6">
        <q-btn flat icon="delete" color="negative" @click="removeContact(index)" />
      </div>
    </div>
    <q-btn label="ADD CONTACT" @click="addContact" />
  </div>
</template>
